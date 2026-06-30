const express = require("express");
const cors = require("cors");
require("dotenv").config();

const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS allows the React frontend to call this backend.
app.use(cors());

// This lets Express read JSON request bodies.
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management API is running.",
  });
});

// All API endpoints start with /api.
app.use("/api", studentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
