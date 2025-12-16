import app from "./app";
process.on("uncaughtException", (err) => {
  console.error("🔥 Erro não capturado:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("🔥 Promise rejeitada:", reason);
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
