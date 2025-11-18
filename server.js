import app from "./app.js";
import { connectDB } from "./Config/db.js";


const MONGO_URI = "mongodb+srv://NicolasAI:1070464999@cluster0.stit6hj.mongodb.net/"; // reemplaza con tu conexión real
connectDB(MONGO_URI);


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
