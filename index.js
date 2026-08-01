const express = require('express');
const app = express();
const PORT =3000;


app.use(express.json());

app.get('/api/prueba', (req, res) => {
    res.status(200).json({ 
      mensaje: "Respuesta Get recibida con exito"
    });
});

app.post('/api/prueba', (req, res) => {
    const datosRecibidos = req.body;
    res.status(201).json({ 
      mensaje: "Respuesta Post recibida",
      datos: datosRecibidos
    });
});

app.put ('/api/prueba/:id' , (req, res) => {
const {id}= req.params;
const datosNuevos = req.body;

res.status(200).json({ 
  mensaje: `Respuesta Put :Actualizando id: ${id}`,
  datos: datosNuevos
});
});

app.delete('/api/prueba/:id', (req, res) => {
    const { id } = req.params;

    res.status(200).json({ 
        mensaje: `Respuesta Delete :recurso id: ${id} eliminando`
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
