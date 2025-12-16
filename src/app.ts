import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import usuarioRoutes from "./routes/usuarioRoutes";
import pessoaRoutes from "./routes/pessoaRoutes";
import edicaoRoutes from "./routes/edicaoRoutes";
import authRoutes from "./routes/authRoutes";
import postRoutes from "./routes/postsRoutes";
import autoridadeRoute from "./routes/autoridadeRoutes";
import locaisRoutes from "./routes/localRoutes";
import perfilRoutes from "./routes/perfilRoutes";
import forumEstatisticasRoutes from "./routes/forumEstatisticasRoutes";
import adminRoutes from "./routes/adminRoutes";



const app = express();


app.use(cors());

app.use(express.json());

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/pessoas", pessoaRoutes);
app.use("/api/edicoes", edicaoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/postagens", postRoutes);
app.use("/api/autoridades", autoridadeRoute);
app.use("/api/locais", locaisRoutes);
app.use("/api/perfil-forum", perfilRoutes);
app.use("/api/forum", forumEstatisticasRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads", express.static("uploads"));



export default app;
