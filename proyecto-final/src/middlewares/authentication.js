import jwt from "jsonwebtoken";

export const authentication = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token no enviado. Usá el header Authorization: Bearer <token>" });
  }

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err) => {
    if (err) {
      return res.status(403).json({ error: "Token inválido o expirado" });
    }
    next();
  });
};
