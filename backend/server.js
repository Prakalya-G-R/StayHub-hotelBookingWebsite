const express = require("express");
const app = express();
const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "GRPrak@081107",
    database: "cove_db",
    allowPublicKeyRetrieval: true
});

db.connect((err)=>{
    if(err){
        console.log("Mysql connection failed: ", err.message);
    }
    else{
        console.log("Mysql connected to cove_db");
    }
});

const PORT = 3000;

app.get("/", (req, res)=>{
    res.send("Cove backend is running!");
});

app.listen(PORT, ()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});

app.get("/api/test", (req, res) =>{
    db.query("SHOW TABLES", (err, results)=>{
        if(err){
            res.send("Error executing query:", err.message);
        }
        else{
            res.json(results);
        }
    });
});