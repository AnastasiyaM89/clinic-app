const express = require("express");
const connectDB = require("./config/db");
const applicationPublicRoutes = require("./routes/applicationPublic");
const applicationProtectedRoutes = require("./routes/applicationProtected");
const authRoutes = require("./routes/auth");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middleware/auth");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/applications", applicationPublicRoutes);
app.use(
  "/api/applications/protected",
  authMiddleware,
  applicationProtectedRoutes
);
app.use("/api", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
