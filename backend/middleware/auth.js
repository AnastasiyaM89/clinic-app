const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Авторизация не пройдена: нет токена." });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error("Проверка токена не выполнена.");

      return res.status(401).json({
        message:
          err.name === "TokenExpiredError"
            ? "Авторизация не пройдена: срок действия токена истек."
            : "Авторизация не пройдена: неверный токен.",
      });
    }

    req.userId = decoded.id;
    next();
  });
};

module.exports = authMiddleware;
