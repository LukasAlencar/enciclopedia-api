import { prisma } from "./prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto"; // ideal usar variável de ambiente

export const AuthService = {
  async login(email: string, senha: string) {

    const user = await prisma.usuario.findUnique({ where: { email } });

    if (!user || !user.senha) {
      return {success: false, message: "Usuário ou senha inválidos", token: null};
    }

    const senhaValida = await bcrypt.compare(senha, user.senha);

    if (!senhaValida) {
      return {success: false, message: "Usuário ou senha inválidos", token: null};
    }

    const token = jwt.sign(
      { id: user.idUsuario, email: user.email },
      SECRET,
      { expiresIn: "7d" }
    );

    return {success: true, message: "Login realizado com sucesso", token, ativo: user.ativo  };
  },

  async register(username: string, email: string, senha: string) {
    const hashed = await bcrypt.hash(senha, 10);

    const novo = await prisma.usuario.create({
      data: { username, email, senha: hashed, ativo: 1 },
    });

    return novo;
  },

  async me(userId: number) {
    const usuario = await prisma.usuario.findUnique({
      where: { idUsuario: userId },
      select: { idUsuario: true, email: true,  username: true, perfis: {where: {ativo: 1}, select: {imagemPerfil: true, apelidoPublico: true}} }
    });
  
    return usuario;
  }
};
