import { generateToken } from "../utils/token-generator.js";

export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ error: "Faltan email y/o password" });
  }

  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }

  const token = generateToken({ id: 1, email });
  res.status(200).json({ token });
}
