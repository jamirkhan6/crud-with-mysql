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


app.post("/create", (req, res) => {
    const sql = "INSERT INTO student SET ?";
    const values = {
        Name : req.body.name,
        Email : req.body.email
    }
    db.query(sql, [values], (err, data) => {
        if(err) return res.json("Error");
        return res.json(data)
    })
})

app.put("/update/:id", (req, res) => {
  const sql = "UPDATE student SET Name = ?, Email = ? WHERE ID = ?";

  const values = [req.body.name, req.body.email, req.params.id];

  db.query(sql, values, (err, data) => {
    if (err) return res.json("update error");
    return res.json(data);
  });
});


app.delete("/students/:id", (req, res) => {
  const sql = "DELETE FROM student WHERE ID = ?";
    const id = req.params.id


  db.query(sql,[id], (err, data) => {
    if (err) return res.json("update error");
    return res.json(data);
  });
});




module.exports = app