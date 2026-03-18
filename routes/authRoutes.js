import express from "express";
import { singIn, getProfile } from "../controllers/authController.js";
import authToken from "../middlewares/authMiddleware.js";
import authRole from "../middlewares/roleMiddlweaere.js";

const router = express.Router();

// Маршрут аутентификации
router.post("/singin", singIn);

// Защищенный маршрут профеля
router.get("/profile", authToken, getProfile);

// Маршрут только для менеджера
router.get("/dashboard", authToken, authRole("manager"), (req, res) => {
  res.json({
    message: "dashboard manager",
  });
});

export default router;
