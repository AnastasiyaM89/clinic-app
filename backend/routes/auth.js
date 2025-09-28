const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {});

    res.cookie("token", token);

    res.status(200).json({
      message: "Успешный вход",
      user: { id: user._id, username: user.username },
    });
  } catch (error) {
    console.error("Login error:", error);
    res
      .status(500)
      .json({ message: "Ошибка аутентификации", error: error.message });
  }
});

module.exports = router;
