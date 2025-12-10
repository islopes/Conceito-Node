import express, { request } from 'express'

const app = express()
app.use(express.json())


const users = []
app.get('/usuarios/:Igor', (request, response) => {
    

    response.status(200).json(users)
})

app.post('/usuarios', (request, response) => {
    users.push(request.body)

    response.status(201).json({ message: 'Usuário salvo com sucesso' })
})

app.listen(3000)