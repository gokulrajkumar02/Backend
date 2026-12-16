import express from "express";
import cors from "cors";
import "dotenv/config";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", todoRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
