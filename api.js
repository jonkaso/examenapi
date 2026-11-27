const express = require('express');
const pc = require('picocolors');
const fs = require('fs');

const app = express();
const port = 4567;

const compras = require('./BBDD/compras.json');
const juegos = require('./BBDD/juegos.json')

app.use(express.json());

app.use((req , res , next) => {
    res.on('finish', () => {

        const status = req.StatusCode;
        const statusColor = status > 400 ? pc.green(status) : pc.red(status);
        const metodo = pc.bold(pc.cyan(req.method));
        const url = pc.white(req.url);
        console.log(`[${metodo} ${url} estado:${statusColor}]`);

    });
next();

});

app.get('/api/juegos', (req,res) => {
    res.json(juegos);
});

app.get('/api/juegos/:id', (req,res) => {
    const id = Number(req.params.id);
    const juego = juegos.find(c => c.id === id);
    
    if(!compra)  {
        return res.status(404).json({estado: 'juego no existe'});

    };
});

res.json(compra);

app.post('/api/juegos', (req,res) =>{
    const nuevoJuego = {
        id: juegos.lenght + 1,
        titulo: req.body.titulo,
        desarrollador: req.body.desarrollador,
        anio: req.body.anio,
        genero: req.body.genero,
        precio: req.body.precio,
        retirado: req.body.retirado,
        copiasVendidas: req.body.copiasVendidas


    }


juegos.push(nuevoJuego);
fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2));

res.status(201).json({estado: 'nuevo juego añadido'});


});


app.get('/api/compras', (req,res) => {

    res.json(compras);

});



app.get('/api/compras/:titulo', (req,res) => {
    const titulo = (req.params.titulo);
    const compra = compras.find(c=> c.titulo === titulo);
    
    if(!compra) {
        return res.status(404).json({estado: 'titulo no existe'});
    };
    res.json(compra);


});

app.post('/api/compras', (req,res) =>{
    const nuevaCompra = {
        juegoId: juegos.lenght + 1,
        usuario: req.body.usuario,
        fecha: req.body.desarrollador,
        estado: req.body.anio
        


    }



compras.push(nuevaCompra);
fs.writeFileSync('./BBDD/compras.json', JSON.stringify(compras, null, 2));

res.status(201).json({estado: 'nuevo compra añadido'});


});







app.delete('/api/juegos/:id', (req, res) => {
const id = Number(req.params.id);
const index = juegos.findIndex(j => j.id === id);

if (index === -1) {
    return res.status(404).json({ error: 'juego no encontrado' });
}

juegos.splice(index, 1);

fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2));

res.json({ mensaje: 'juego eliminado correctamente' });
});


app.delete('/api/juegos/:titulo', (req,res) => {
    const titulo = req.params.titulo
    const index = juegos.findIndex (j => j.titulo === titulo)



if (index === -1) {
    return res.status(404).json({error: 'juego no encontrado'});
}
juegos.splice(index, 1);

fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2));

res.json({mensaje: 'juego eliminado por titulo '});

});




// Aqui he intentado generar el juegos index y como el put es diferente del delete y del post, no me esta saliendo el juegos[index] con los req.bold.titulo,


// app.put('/api/juegos/:id', (req,res) => {
//     const id = Number(req.params.id);
//     const juego = juegos.findIndex(c => c.id === id);

// if(juego) {
//     return res.status(404).json({estado: 'juego no existe'});
// }

// juegos[index] = {
//     id: id, || juegos[index] req.bold.id,
//     titulo:  titulo, || juegos[index] req.bold.titulo,
//     desarrollador : desarrollador, || juegos[index] req.bold.desarrollador,

// });




app.use((req, res) => {
res.status(404).send('<h1>Error 404</h1> \n <h2>Page Not Found </h2>');
});

app.listen(port, () => {
console.log(pc.green(`Servidor listo escuchando en http://127.0.0.1:${port}`));
});



