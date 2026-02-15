const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
    try {
        const data = fs.readFileSync('mensajes.json', 'utf-8');
        const mensajes = JSON.parse(data);

        let listaMensajes = '';

        mensajes.forEach(m => {
            listaMensajes += `
                <div style="border:1px solid #ccc; padding:10px; margin:10px;">
                    <h3>${m.usuario}</h3>
                    <p>${m.mensaje}</p>
                </div>
            `;
        });

        const html = `
            <h1>Libro de Visitas 📖</h1>

            <form method="POST" action="/nuevo-mensaje">
                <input type="text" name="usuario" placeholder="Tu nombre" required>
                <br><br>
                <textarea name="mensaje" placeholder="Tu mensaje" required></textarea>
                <br><br>
                <button type="submit">Enviar</button>
            </form>

            <hr>
            <h2>Mensajes:</h2>
            ${listaMensajes}
        `;

        res.send(html);

    } catch (error) {
        res.send("Error al leer los mensajes.");
    }
});


app.post('/nuevo-mensaje', (req, res) => {

    const nuevoMensaje = {
        usuario: req.body.usuario,
        mensaje: req.body.mensaje
    };

    try {
        const data = fs.readFileSync('mensajes.json', 'utf-8');
        const mensajes = JSON.parse(data);

        mensajes.push(nuevoMensaje);

        fs.writeFileSync(
            'mensajes.json',
            JSON.stringify(mensajes, null, 2)
        );

        res.redirect('/');

    } catch (error) {
        res.send("Error al guardar el mensaje.");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
