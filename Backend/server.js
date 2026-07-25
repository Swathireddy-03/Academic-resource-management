require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const dotenv = require("dotenv");
const mysql = require("mysql2");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// MYSQL CONNECTION

const db = mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"123456789",
    database:"eduvalt"

});


db.connect((err)=>{

    if(err){
        console.log("Database connection failed",err);
    }
    else{
        console.log("MySQL Connected");
    }

});



// CLOUDINARY

cloudinary.config({

    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET

});



// STORAGE

const storage = new CloudinaryStorage({

    cloudinary:cloudinary,

    params:{
        folder:"EduVault",
        resource_type:"auto",
        public_id:(req,file)=>file.originalname
    }

});


const upload = multer({
    storage
});




// GET MATERIALS

app.get("/materials",(req,res)=>{


    db.query(
        "SELECT * FROM materials",

        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }


            res.json(result);

        }
    );


});





// UPLOAD MATERIAL

app.post(
"/upload",
upload.single("file"),
(req,res)=>{


    if(!req.file){

        return res.status(400).json({
            message:"No file uploaded"
        });

    }


    const fileUrl = req.file.path;
    const public_id = req.file.filename;


    const sql = `
    INSERT INTO materials
    (title,category,file_url,public_id,description,timestamp)
    VALUES(?,?,?,?,?,?)
    `;


    const values=[

        req.body.title,

        req.body.category,

        fileUrl,

        public_id,

        req.body.description,

        new Date()

    ];



    db.query(
        sql,
        values,

        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json(err);

            }


            res.json({

                message:"Upload successful"

            });


        }
    );


});






// DELETE MATERIAL

app.delete("/materials/:id",(req,res)=>{


    const id=req.params.id;


    console.log("Delete ID:",id);



    db.query(

        "DELETE FROM materials WHERE id=?",

        [id],


        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Delete failed"
                });

            }



            if(result.affectedRows===0){

                return res.status(404).json({
                    message:"File not found"
                });

            }



            res.json({

                message:"File deleted successfully"

            });


        }

    );


});





app.listen(5000,()=>{

    console.log("Server running on port 5000");

});