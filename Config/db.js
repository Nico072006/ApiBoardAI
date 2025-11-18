import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://NicolasAI:1070464999@cluster0.stit6hj.mongodb.net/");
    console.log("Mongo conectado 🚀");
  } catch (err) {
    console.error("Error al conectar:", err);
  }
};
