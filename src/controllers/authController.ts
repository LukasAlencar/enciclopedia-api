import { Request, Response } from "express";
import { AuthService } from "../services/authService";

export const AuthController = {
  async login(req: Request, res: Response) {
    try {
      
      const { email, senha } = req.body;
      if (!email || !senha)
        return res.status(400).json({ error: "Email e senha são obrigatórios" });

      const result = await AuthService.login(email, senha);
      
      if(result.ativo !== 1) {
        return res.status(401).json({ message: "Usuário Inativo" });
      }

      if(!result.success) {
        return res.status(401).json({ error: result.message });
      }
      return res.status(200).json({ message: result.message, token: result.token });

    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  },

  async register(req: Request, res: Response) {
    try {
      const { username, email, senha } = req.body;
      if (!username || !email || !senha)
        return res.status(400).json({ error: "Preencha todos os campos" });

      const novo = await AuthService.register(username, email, senha);
      return res.status(201).json(novo);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  },

  async me(req: Request, res: Response) {
    const usuario = await AuthService.me(req.userId!);
  
    return res.json({ usuario });
  }
};
