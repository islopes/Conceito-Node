import express, { request } from 'express'

const app = express()


app.get('/usuarios', (request, response) =>{
    console.log(request)
    response.send('Rota de usuários')
})

app.post('/usuarios', (request, response) =>{
    response.send('Usuário salvo com sucesso')

})

app.listen(3000)