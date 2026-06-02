const request = require("supertest");
const app = require("../server");
const prisma = require("../config/prisma");
const { closeRedisConnections } = require("../config/redis");

jest.setTimeout(30000);

const testPrefix = "TEST_JWT_";
const testEmail = `test.jwt.${Date.now()}@studysync.com`;
const testPassword = "123456";

let token = null;
let createdId = null;

describe("StudySync API - Pruebas de integración con JWT", () => {
  afterAll(async () => {
    await prisma.sesion.deleteMany({
      where: {
        titulo: {
          startsWith: testPrefix
        }
      }
    });

    await prisma.usuario.deleteMany({
      where: {
        email: testEmail
      }
    });

    await prisma.$disconnect();
    closeRedisConnections();
  });

  test("GET / debe verificar que la API esté activa", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.mensaje).toBe("API StudySync funcionando correctamente");
  });

  test("POST /auth/register debe registrar un usuario de prueba", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send({
        nombre: "Usuario Test JWT",
        email: testEmail,
        password: testPassword
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.error).toBe(false);
    expect(response.body.data.email).toBe(testEmail);
  });

  test("POST /auth/login debe iniciar sesión y devolver token JWT", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({
        email: testEmail,
        password: testPassword
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body).toHaveProperty("token");

    token = response.body.token;
  });

  test("GET /api/sesiones sin token debe devolver 401", async () => {
    const response = await request(app).get("/api/sesiones");

    expect(response.statusCode).toBe(401);
    expect(response.body.error).toBe(true);
  });

  test("GET /auth/me con token debe devolver el usuario autenticado", async () => {
    const response = await request(app)
      .get("/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.data.email).toBe(testEmail);
  });

  test("GET /api/sesiones con token debe listar sesiones", async () => {
    const response = await request(app)
      .get("/api/sesiones")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test("POST /api/sesiones con token debe crear una sesión en Supabase", async () => {
    const response = await request(app)
      .post("/api/sesiones")
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: `${testPrefix}Sesion creada desde Jest con JWT`,
        materia: "Programacion IV",
        fecha: "2026-06-10",
        hora: "18:00",
        lugar: "Biblioteca UPDS",
        cupos: 5,
        completada: false
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.error).toBe(false);
    expect(response.body.data).toHaveProperty("id");

    createdId = response.body.data.id;
  });

  test("GET /api/sesiones/:id con token debe obtener la sesión creada", async () => {
    const response = await request(app)
      .get(`/api/sesiones/${createdId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.data.id).toBe(createdId);
  });

  test("PUT /api/sesiones/:id con token debe actualizar la sesión creada", async () => {
    const response = await request(app)
      .put(`/api/sesiones/${createdId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: `${testPrefix}Sesion actualizada desde Jest con JWT`,
        materia: "Programacion IV",
        fecha: "2026-06-11",
        hora: "19:00",
        lugar: "Aula 205",
        cupos: 10,
        completada: false
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.data.titulo).toBe(`${testPrefix}Sesion actualizada desde Jest con JWT`);
    expect(response.body.data.cupos).toBe(10);
  });

  test("POST /api/sesiones/:id/unirse con token debe unir al usuario y descontar un cupo", async () => {
  const response = await request(app)
    .post(`/api/sesiones/${createdId}/unirse`)
    .set("Authorization", `Bearer ${token}`);

  expect(response.statusCode).toBe(201);
  expect(response.body.error).toBe(false);
  expect(response.body.mensaje).toBe("Usuario unido a la sesión correctamente");
  expect(response.body.data).toHaveProperty("participacion");
  expect(response.body.data).toHaveProperty("sesion");
  expect(response.body.data.sesion.cupos).toBe(9);
  });


  test("POST /api/sesiones/:id/llenar con token debe marcar la sesión como llena", async () => {
    const response = await request(app)
      .post(`/api/sesiones/${createdId}/llenar`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.data.cupos).toBe(0);
  });

  test("DELETE /api/sesiones/:id con token debe eliminar la sesión creada", async () => {
    const response = await request(app)
      .delete(`/api/sesiones/${createdId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.data.id).toBe(createdId);
  });

  test("GET /api/sesiones/:id con token debe devolver 404 si la sesión fue eliminada", async () => {
    const response = await request(app)
      .get(`/api/sesiones/${createdId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe(true);
  });

  test("POST /auth/logout debe cerrar sesión e invalidar el token", async () => {
    const response = await request(app)
      .post("/auth/logout")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.error).toBe(false);
  });

  test("GET /api/sesiones usando token invalidado debe devolver 401", async () => {
    const response = await request(app)
      .get("/api/sesiones")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(401);
    expect(response.body.error).toBe(true);
  });
});