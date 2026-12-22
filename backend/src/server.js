require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const http = require("http");
const { initSocket } = require("./sockets");

const PORT = process.env.PORT || 5001;

const server = http.createServer(app);

const startServer = async () => {
  try {
    await connectDB();

    initSocket(server);

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();