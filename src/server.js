const express = require("express");
const dotenv = require("dotenv");
const swaggerUi = require("swagger-ui-express");
const helmet = require("helmet");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const sesionesRoutes = require("./routes/sesiones.routes");
const authRoutes = require("./routes/auth.routes");
const swaggerDocument = require("./docs/swagger");

const { apiLimiter } = require("./middlewares/rateLimit.middleware");
const { autenticarToken } = require("./middlewares/auth.middleware");
const {
  notFoundHandler,
  errorHandler
} = require("./middlewares/error.middleware");
const { initSocket } = require("./sockets/socket");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST"]
  }
});

initSocket(io);

app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API StudySync funcionando correctamente"
  });
});

app.get("/notifications", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/notifications.html"));
});

app.use("/auth", apiLimiter, authRoutes);

app.use("/api", apiLimiter);
app.use("/api/sesiones", autenticarToken, sesionesRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Dashboard de notificaciones en http://localhost:${PORT}/notifications`);
  });
}

module.exports = app;