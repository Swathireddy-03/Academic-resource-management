const mysql = require("mysql2");

const db = mysql.createConnection({

  host: process.env.autorack.proxy.rlwy.net,

  user: process.env.root,

  password: process.env.AbqcoSEQpzNliJHsxRvGnGaaVCaQwzcj,

  database: process.env.railway,

  timezone: "+05:30"

});


db.connect((err)=>{

  if(err){
    console.log("Database connection failed",err);
  }
  else{
    console.log("MySQL Connected Successfully");
  }

});


module.exports = db;