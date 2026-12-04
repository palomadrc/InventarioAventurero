import express from "express";

const router = express.Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let siguienteId = 4;

router.get("/", (req, res) => {
    res.json(inventario);
});

// 2. Agregar un nuevo objeto al inventario
router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;
    const tiposPermitidos = ["ARMA", "ARMADURA", "CONSUMIBLE"];

    if (!nombre) {
        return res.status(400).json({ mensaje: "El nombre del objeto es obligatorio" });
    }

    if (!tiposPermitidos.includes(tipo)) {
        return res.status(400).json({
            mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE"
        });
    }

    if (cantidad === undefined || cantidad <= 0) {
        return res.status(400).json({
            mensaje: "La cantidad debe ser mayor a cero"
        });
    }

    if (valor === undefined || valor < 0) {
        return res.status(400).json({
            mensaje: "El valor no puede ser negativo"
        });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre,
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json({
        mensaje: "Objeto agregado al inventario",
        objeto: nuevoObjeto
    });
});

router.post("/:id/usar", (req, res) => {
    const id = parseInt(req.params.id);

    const objeto = inventario.find((item) => item.id === id);

    if (!objeto) {
        return res.status(404).json({ mensaje: "Objeto no encontrado en el inventario" });
    }

    if (objeto.cantidad === 0) {
        return res.status(400).json({ mensaje: "No puedes utilizar un objeto con cantidad 0" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter((item) => item.id !== id);

        return res.json({
            mensaje: `Usaste "${objeto.nombre}". Su cantidad llegó a 0 y fue eliminado del inventario`
        });
    }

    res.json({
        mensaje: `Usaste "${objeto.nombre}"`,
        objeto: objeto
    });
});

export default router;