const express = require('express')
const cors = require('cors')
const mySql = require('mysql')

const app = express();


app.use(express.json())
app.use(cors())


const db = mySql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "crud"
})


app.get("/", (req, res) => {
    const sql = "SELECT * FROM student"
    db.query(sql, (err, data) => {
        if(err) return res.json("error")
        return res.json(data)
    })
})






module.exports = app