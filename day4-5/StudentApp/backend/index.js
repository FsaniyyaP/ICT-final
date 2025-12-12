const express = require("express")
require("./connection")
const stuModel=require("./model/studentmodel")
const app = express()
var cors = require('cors')
//middleware
app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send('Hello World')
})
    app.get('/s', (req, res) => {
        res.send('FARSEENA')
    })
    
app.post("/add", async (req, res) => {
    await stuModel(req.body).save()
    res.send("data added")
})
app.get("/view", async (req, res) => {
    var data = await stuModel.find()
    res.send(data)
    app.put("/update/:id", async (req, res) => {
        await stuModel.findByIdAndUpdate(req.params.id, req.body)
        res.send("data updated")
    })
})
app.delete("/rem/:id", async (req, res) => {
    await stuModel.findByIdAndDelete(req.params.id)
    res.send("data deleted")
})
    app.listen(3000, () => {
        console.log('Server is running')
    })

