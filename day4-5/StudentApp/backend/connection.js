const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://Farseena:Farsi@cluster0.mgj1dzz.mongodb.net/?appName=Cluster0")
    .then(() =>
    {
        console.log("connected")
    })
    .catch((err) => {
        console.log(err)
    }
    )