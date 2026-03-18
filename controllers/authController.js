// Контролер авторизации

import bcryptjs from "bcryptjs";
import users from "../data/user.js";
import generateToken from "../utils/generateToken.js";

// Логин пользователя
export async function singIn(req, res) {
  const { email, password } = req.body;
  try {
    const user = users.find((user) => user.email === email);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Сравниваем пароль, если нашли пользователя
    const validePassword = await bcryptjs.compare(password, user.password);

    if (!validePassword) {
      return res.status(401).json({
        message: "Не верный пароль",
      });
    }

    // Генерируем JWT
    const token = generateToken(user);

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error login",
    });
  }
}

// Получение профиля

export function getProfile(req, res) {
  res.json({
    message: "User profile",
    user: req.user,
  });
}
