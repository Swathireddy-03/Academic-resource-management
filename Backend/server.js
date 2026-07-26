require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mysql = require("mysql2");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const app = express();

app.use(cors());
app.use(express.json());


// ===============================
// MYSQL CONNECTION (RAILWAY)
// ===============================

const db = mysql.createConnection({

    host: process.env.DB_HOST,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_NAME,

    port: process.env.DB_PORT

});


db.connect((err)=>{

    if(err){

        console.log(
            "Database connection failed:",
            err.message
        );

    }
    else{

        console.log(
            "MySQL Connected Successfully"
        );

    }

});




// ===============================
// CLOUDINARY CONFIGURATION
// ===============================

cloudinary.config({

    cloud_name:
    process.env.CLOUDINARY_CLOUD_NAME,

    api_key:
    process.env.CLOUDINARY_API_KEY,

    api_secret:
    process.env.CLOUDINARY_API_SECRET

});




// ===============================
// CLOUDINARY STORAGE
// ===============================

const storage = new CloudinaryStorage({

    cloudinary: cloudinary,

    params: {

        folder: "EduVault",

        resource_type: "auto",

        public_id: (req,file)=>
        file.originalname

    }

});


const upload = multer({
    storage
});




// ===============================
// GET ALL MATERIALS
// ===============================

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





// ===============================
// UPLOAD MATERIAL
// ===============================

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



    const values = [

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

                message:
                "Upload successful"

            });


        }

    );


});






// ===============================
// DELETE MATERIAL
// ===============================

app.delete("/materials/:id",(req,res)=>{


    const id = req.params.id;



    console.log(
        "Delete ID:",
        id
    );



    db.query(

        "DELETE FROM materials WHERE id=?",

        [id],

        (err,result)=>{


            if(err){

                console.log(err);


                return res.status(500).json({

                    message:
                    "Delete failed"

                });

            }



            if(result.affectedRows === 0){

                return res.status(404).json({

                    message:
                    "File not found"

                });

            }



            res.json({

                message:
                "File deleted successfully"

            });


        }

    );


});






// ===============================
// CONTACT ROUTES
// ===============================

// Send Contact Message
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    db.query(
        "INSERT INTO contact (name, email, message) VALUES (?, ?, ?)",
        [name, email, message],
        (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    message: "Server Error",
                });
            }

            res.json({
                success: true,
                message: "Message Sent Successfully",
            });
        }
    );
});

// Get All Messages
app.get("/contact", (req, res) => {
    db.query(
        "SELECT * FROM contact ORDER BY created_at DESC",
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                });
            }

            res.json(result);
        }
    );
});

// Delete Message
app.delete("/contact/:id", (req, res) => {
    db.query(
        "DELETE FROM contact WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                });
            }

            res.json({
                success: true,
                message: "Message Deleted Successfully",
            });
        }
    );
});




// ===============================
// START SERVER (RENDER)
// ===============================

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{


    console.log(
        `Server running on port ${PORT}`
    );


});