let ioInstance = null;

const initSocket = (io) => {
  ioInstance = io;

  io.on("connection", (socket) => {
    console.log("Cliente conectado a Socket.IO:", socket.id);

    socket.emit("notification", {
      type: "connection.success",
      message: "Conectado a StudySync en tiempo real",
      timestamp: new Date().toISOString()
    });

    socket.on("disconnect", () => {
      console.log("Cliente desconectado de Socket.IO:", socket.id);
    });
  });
};

const emitNotification = (event) => {
  if (!ioInstance) {
    console.log("Socket.IO aún no está inicializado");
    return;
  }

  ioInstance.emit("notification", event);
};

module.exports = {
  initSocket,
  emitNotification
};