import express from "express";
import cors from "cors";

import InventarioRouter from "./service/Inventario.js";

const app = express();
// peticiones desde front
app.use(cors());
//peticiones en formato json a express
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Inventario funcionando ")
});

app.use("/inventario", InventarioRouter);

export default app; 