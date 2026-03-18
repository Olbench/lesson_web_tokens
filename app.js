import express from "express";
import dotenv from "dotenv";
import authRouters from "./routes/authRoutes.js";
import loggerMiddleware from "./middlewares/loggerMiddleware.js";

dotenv.config();
const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

// Подключаем наш middleware для логирования запросов
app.use(loggerMiddleware);

// Подключаем маршруты авторизации
app.use("/auth", authRouters);

// Простой тестовый маршрут
app.get("/", (req, res) => {
  res.send("Сервер запущен");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost?${PORT}`);
});
