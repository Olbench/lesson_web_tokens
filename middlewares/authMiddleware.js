// Middleware для проверки JWT
/**
 * Этот middleware проверяет:
 * 1. Есть ли токен
 * 2. Валиден ли токен
 * 3. Декодирует данные пользователя
 */

import jwt, { decode } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

function authToken(req, res, next) {
  // Получаем заголовок AUTHORIZATION
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token не предоставлен",
    });
  }
  // Проверяем формат Bearer
  if (!authHeader.startsWith("Bearer")) {
    return res.status(401).json({
      message: "Не допустимый формат токена",
    });
  }

  // Извлекаем токен
  const token = authHeader.split(" ")[1];

  // Проверяем токен
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        message: "Не действительный токен",
      });
    }
    req.user = decoded;

    next();
  });
}

export default authToken;
