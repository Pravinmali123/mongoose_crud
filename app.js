const express = require('express')
const app = express()


const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/student')
.then(() => {
    console.log("Connection success");
})
.catch((error) => {
    console.log(error);
})


let USER = require('./model/user')

app.get('/' , async (req , res) => {


    const allData = await USER.find()

    res.render('index.ejs', { allData })
   
})



app.get('/createData' , async(req , res) => {

    const data = req.query


    await USER.create(data)

    res.redirect('/')
    
})

app.get('/deleteData/:id' , async(req , res) => {

    const deleteId = req.params.id

    await USER.findByIdAndDelete(deleteId)

    res.redirect('/')
})

app.get('/updateData/:id' , async(req , res) => {
   
   
     res.redirect('/')  
   
})





app.listen(3000)