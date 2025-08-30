const express = require('express')
const juice = require('juice')
const app = express()
const email = require('@sendgrid/mail');
const dotenv = require('dotenv').config();
const { EMAIL_NEW_MOVIE_TEMPLATE } = require('./utils/constants_templates');
const port = 3000

email.setApiKey(process.env.SENDGRID_API_KEY);

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/send-email', async (req, res) => {
    const emailContent = {
        to: 'pedrohenriqueteofilo2707@gmail.com',
        from: 'pedrohenriqueteofilo2707@gmail.com',
        subject: 'Novo filme adicionado',
        html: juice(EMAIL_NEW_MOVIE_TEMPLATE),
    };

    try {
        await email.send(emailContent)

        res.status(200).send("Email enviado com sucesso")
    } catch (error) {
        res.status(500).send("Erro ao enviar o email")
    }
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
