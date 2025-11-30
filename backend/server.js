const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const groupCartRoutes = require("./routes/groupCartRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// ------------------------------
// SOCKET.IO SETUP
// ------------------------------
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // allow frontend
    methods: ["GET", "POST"],
  },
});

// When socket connects
io.on("connection", (socket) => {
  console.log("🟢 Socket connected:", socket.id);

  // Join group room
  socket.on("joinGroupRoom", (groupId) => {
    socket.join("group_" + groupId);
    console.log(`User joined room: group_${groupId}`);
  });

  // Leave group room
  socket.on("leaveGroupRoom", (groupId) => {
    socket.leave("group_" + groupId);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected");
  });
});

// Export io so controllers can use it
module.exports.io = io;

// ------------------------------
// API ROUTES
// ------------------------------
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/group-cart", groupCartRoutes);
const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment", paymentRoutes);



// ------------------------------
// START SERVER
// ------------------------------
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`🚀 Server running with Socket.IO on port ${PORT}`)
);
