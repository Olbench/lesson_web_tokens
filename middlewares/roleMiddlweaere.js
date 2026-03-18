// Middleware для проверки роли пользователя
// Позволяет ограничивать доступ к защищенным маршрутам по ролям

function authRole(requiredRole) {
  return (req, res, next) => {
    // Проверяем роль пользователя
    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        message: "Доступ запрещен",
      });
    }

    next();
  };
}

export default authRole;
