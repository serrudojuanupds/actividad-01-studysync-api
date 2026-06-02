const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "StudySync API",
    version: "4.0.0",
    description:
      "API REST para gestionar sesiones de estudio. Incluye autenticación JWT, Supabase PostgreSQL con Prisma ORM, Redis Pub/Sub, Redis Cache, Rate Limiting y documentación Swagger."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local"
    },
    {
      url: "https://studysync-api-ivi1.onrender.com",
      description: "Servidor en producción"
    },
     {
      url: "https://actividad-01-studysync-api.onrender.com",
      description: "Servidor en producción"
    }
  ],
  tags: [
    {
      name: "Sistema",
      description: "Endpoints generales de la API"
    },
    {
      name: "Autenticación",
      description: "Registro, login, perfil y logout con JWT"
    },
    {
      name: "Sesiones",
      description: "Endpoints protegidos para gestionar sesiones de estudio"
    }
  ],
  paths: {
    "/": {
      get: {
        tags: ["Sistema"],
        summary: "Verificar estado de la API",
        description: "Endpoint principal para comprobar que la API está funcionando.",
        responses: {
          200: {
            description: "API funcionando correctamente",
            content: {
              "application/json": {
                example: {
                  mensaje: "API StudySync funcionando correctamente"
                }
              }
            }
          }
        }
      }
    },

    "/auth/register": {
      post: {
        tags: ["Autenticación"],
        summary: "Registrar usuario",
        description:
          "Registra un nuevo usuario en Supabase. La contraseña se almacena de forma segura utilizando bcrypt.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RegisterInput"
              },
              example: {
                nombre: "Usuario Demo",
                email: "demo@test.com",
                password: "123456"
              }
            }
          }
        },
        responses: {
          201: {
            description: "Usuario registrado correctamente",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Usuario registrado correctamente",
                  data: {
                    id: 1,
                    nombre: "Usuario Demo",
                    email: "demo@test.com",
                    createdAt: "2026-06-01T18:00:00.000Z"
                  }
                }
              }
            }
          },
          400: {
            description: "Datos inválidos o incompletos"
          },
          409: {
            description: "El email ya está registrado"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },

    "/auth/login": {
      post: {
        tags: ["Autenticación"],
        summary: "Iniciar sesión",
        description:
          "Valida las credenciales del usuario y devuelve un token JWT para acceder a rutas protegidas.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginInput"
              },
              example: {
                email: "demo@test.com",
                password: "123456"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Login correcto",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Login correcto",
                  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                  usuario: {
                    id: 1,
                    nombre: "Usuario Demo",
                    email: "demo@test.com"
                  }
                }
              }
            }
          },
          400: {
            description: "Email y password son obligatorios"
          },
          401: {
            description: "Credenciales inválidas"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },

    "/auth/me": {
      get: {
        tags: ["Autenticación"],
        summary: "Obtener perfil del usuario autenticado",
        description:
          "Devuelve la información del usuario autenticado usando el token JWT.",
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          200: {
            description: "Usuario autenticado correctamente",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Usuario autenticado correctamente",
                  data: {
                    id: 1,
                    nombre: "Usuario Demo",
                    email: "demo@test.com",
                    createdAt: "2026-06-01T18:00:00.000Z",
                    updatedAt: "2026-06-01T18:00:00.000Z"
                  }
                }
              }
            }
          },
          401: {
            description: "Token no proporcionado, inválido, expirado o en blacklist"
          }
        }
      }
    },

    "/auth/logout": {
      post: {
        tags: ["Autenticación"],
        summary: "Cerrar sesión",
        description:
          "Cierra la sesión del usuario agregando el token JWT a una blacklist en Redis. Después del logout, el token ya no puede utilizarse.",
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          200: {
            description: "Sesión cerrada correctamente",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Sesión cerrada correctamente. Token invalidado."
                }
              }
            }
          },
          401: {
            description: "Token no proporcionado o inválido"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },

    "/api/sesiones": {
      get: {
        tags: ["Sesiones"],
        summary: "Listar sesiones",
        description:
          "Devuelve todas las sesiones de estudio. Primero intenta obtenerlas desde Redis Cache; si no existen, consulta Supabase mediante Prisma.",
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          200: {
            description: "Sesiones obtenidas correctamente",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Sesiones obtenidas desde Supabase",
                  origen: "supabase",
                  data: []
                }
              }
            }
          },
          401: {
            description: "Token requerido"
          },
          429: {
            description: "Demasiadas solicitudes"
          }
        }
      },

      post: {
        tags: ["Sesiones"],
        summary: "Crear sesión",
        description:
          "Crea una nueva sesión en Supabase usando Prisma, invalida caché Redis y publica el evento study-session.created.",
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/SesionInput"
              },
              example: {
                titulo: "Repaso para examen",
                materia: "Programacion IV",
                fecha: "2026-06-01",
                hora: "18:00",
                lugar: "Biblioteca UPDS",
                cupos: 5,
                completada: false
              }
            }
          }
        },
        responses: {
          201: {
            description: "Sesión creada correctamente"
          },
          400: {
            description: "Faltan campos obligatorios"
          },
          401: {
            description: "Token requerido"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      },

      delete: {
        tags: ["Sesiones"],
        summary: "Vaciar sesiones",
        description:
          "Elimina todas las sesiones, invalida todo el caché de sesiones y publica el evento study-session.cleared.",
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          200: {
            description: "Todas las sesiones fueron eliminadas correctamente"
          },
          401: {
            description: "Token requerido"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },

    "/api/sesiones/buscar": {
      get: {
        tags: ["Sesiones"],
        summary: "Buscar sesiones",
        description:
          "Busca sesiones por título, materia o lugar. La búsqueda ignora mayúsculas, minúsculas y tildes.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            description: "Texto de búsqueda",
            schema: {
              type: "string"
            },
            example: "programacion"
          }
        ],
        responses: {
          200: {
            description: "Búsqueda realizada correctamente"
          },
          400: {
            description: "El parámetro q es obligatorio"
          },
          401: {
            description: "Token requerido"
          },
          429: {
            description: "Demasiadas solicitudes"
          }
        }
      }
    },

    "/api/sesiones/{id}": {
      get: {
        tags: ["Sesiones"],
        summary: "Obtener sesión por ID",
        description:
          "Devuelve una sesión específica según su ID. Primero intenta obtenerla desde Redis Cache; si no existe, consulta Supabase.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la sesión",
            schema: {
              type: "integer"
            },
            example: 1
          }
        ],
        responses: {
          200: {
            description: "Sesión encontrada correctamente"
          },
          400: {
            description: "ID inválido"
          },
          401: {
            description: "Token requerido"
          },
          404: {
            description: "No se encontró una sesión con el ID proporcionado"
          },
          429: {
            description: "Demasiadas solicitudes"
          }
        }
      },

      put: {
        tags: ["Sesiones"],
        summary: "Actualizar sesión",
        description:
          "Actualiza una sesión existente en Supabase, invalida caché Redis y publica el evento study-session.updated.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la sesión",
            schema: {
              type: "integer"
            },
            example: 1
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/SesionInput"
              },
              example: {
                titulo: "Sesión modificada con JWT",
                materia: "Programacion IV",
                fecha: "2026-06-02",
                hora: "19:00",
                lugar: "Aula 205",
                cupos: 10,
                completada: false
              }
            }
          }
        },
        responses: {
          200: {
            description: "Sesión actualizada correctamente"
          },
          400: {
            description: "Datos inválidos"
          },
          401: {
            description: "Token requerido"
          },
          404: {
            description: "No se encontró una sesión con el ID proporcionado"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      },

      delete: {
        tags: ["Sesiones"],
        summary: "Eliminar sesión",
        description:
          "Elimina una sesión por ID en Supabase, invalida caché Redis y publica el evento study-session.deleted.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la sesión",
            schema: {
              type: "integer"
            },
            example: 1
          }
        ],
        responses: {
          200: {
            description: "Sesión eliminada correctamente"
          },
          400: {
            description: "ID inválido"
          },
          401: {
            description: "Token requerido"
          },
          404: {
            description: "No se encontró una sesión con el ID proporcionado"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },

    "/api/sesiones/{id}/llenar": {
      post: {
        tags: ["Sesiones"],
        summary: "Marcar sesión como llena",
        description:
          "Cambia los cupos de una sesión a 0, invalida caché Redis y publica el evento study-session.full.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la sesión",
            schema: {
              type: "integer"
            },
            example: 1
          }
        ],
        responses: {
          200: {
            description: "La sesión fue marcada como llena correctamente"
          },
          400: {
            description: "ID inválido"
          },
          401: {
            description: "Token requerido"
          },
          404: {
            description: "No se encontró una sesión con el ID proporcionado"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    },
    
    "/api/sesiones/{id}/unirse": {
      post: {
        tags: ["Sesiones"],
        summary: "Unirse a una sesión",
        description:
          "Permite que un usuario autenticado se una a una sesión de estudio. La API registra la participación, descuenta un cupo, invalida el caché Redis y publica el evento study-session.joined. Si los cupos llegan a 0, también publica el evento study-session.full.",
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la sesión",
            schema: {
              type: "integer"
            },
            example: 1
          }
        ],
        responses: {
          201: {
            description: "Usuario unido a la sesión correctamente",
            content: {
              "application/json": {
                example: {
                  error: false,
                  mensaje: "Usuario unido a la sesión correctamente",
                  data: {
                    participacion: {
                      id: 1,
                      usuarioId: 2,
                      sesionId: 5,
                      createdAt: "2026-06-01T18:00:00.000Z"
                    },
                    sesion: {
                      id: 5,
                      titulo: "Repaso para examen",
                      materia: "Programacion IV",
                      fecha: "2026-06-01",
                      hora: "18:00",
                      lugar: "Biblioteca UPDS",
                      cupos: 4,
                      completada: false
                    }
                  }
                }
              }
            }
          },
          400: {
            description: "ID inválido o sesión sin cupos disponibles"
          },
          401: {
            description: "Token requerido"
          },
          404: {
            description: "No se encontró una sesión con el ID proporcionado"
          },
          409: {
            description: "El usuario ya está unido a esta sesión"
          },
          429: {
            description: "Demasiadas solicitudes"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    }
  },

  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description:
          "Ingrese el token JWT obtenido en /auth/login. En Swagger normalmente se pega solo el token, sin escribir la palabra Bearer."
      }
    },

    schemas: {
      RegisterInput: {
        type: "object",
        required: ["nombre", "email", "password"],
        properties: {
          nombre: {
            type: "string",
            example: "Usuario Demo"
          },
          email: {
            type: "string",
            example: "demo@test.com"
          },
          password: {
            type: "string",
            example: "123456"
          }
        }
      },

      LoginInput: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: {
            type: "string",
            example: "demo@test.com"
          },
          password: {
            type: "string",
            example: "123456"
          }
        }
      },

      Usuario: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            example: 1
          },
          nombre: {
            type: "string",
            example: "Usuario Demo"
          },
          email: {
            type: "string",
            example: "demo@test.com"
          },
          createdAt: {
            type: "string",
            example: "2026-06-01T18:00:00.000Z"
          },
          updatedAt: {
            type: "string",
            example: "2026-06-01T18:00:00.000Z"
          }
        }
      },

      Sesion: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            example: 1
          },
          titulo: {
            type: "string",
            example: "Repaso de Programación IV"
          },
          materia: {
            type: "string",
            example: "Programación IV"
          },
          fecha: {
            type: "string",
            example: "2026-05-20"
          },
          hora: {
            type: "string",
            example: "18:00"
          },
          lugar: {
            type: "string",
            example: "Biblioteca UPDS"
          },
          cupos: {
            type: "integer",
            example: 5
          },
          completada: {
            type: "boolean",
            example: false
          },
          usuarioId: {
            type: "integer",
            nullable: true,
            example: 1
          },
          createdAt: {
            type: "string",
            example: "2026-06-01T18:00:00.000Z"
          },
          updatedAt: {
            type: "string",
            example: "2026-06-01T18:00:00.000Z"
          }
        }
      },

      SesionInput: {
        type: "object",
        required: [
          "titulo",
          "materia",
          "fecha",
          "hora",
          "lugar",
          "cupos",
          "completada"
        ],
        properties: {
          titulo: {
            type: "string",
            example: "Repaso para examen"
          },
          materia: {
            type: "string",
            example: "Programacion IV"
          },
          fecha: {
            type: "string",
            example: "2026-06-01"
          },
          hora: {
            type: "string",
            example: "18:00"
          },
          lugar: {
            type: "string",
            example: "Biblioteca UPDS"
          },
          cupos: {
            type: "integer",
            example: 5
          },
          completada: {
            type: "boolean",
            example: false
          },
          usuarioId: {
            type: "integer",
            nullable: true,
            example: 1
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;