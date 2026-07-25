const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.autorack.proxy.rlwy.net,
  user: process.env.root,
  password: process.env.AbqcoSEQpzNliJHsxRvGnGaaVCaQwzcj,
  database: process.env.railway,
  port: process.env.31293
});

db.connect((err)=>{
  if(err){
    console.log("Database connection failed:",err.message);
  }
  else{
    console.log("Database Connected Successfully");
  }
});

module.exports = db;