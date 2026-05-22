import express from "express";

import mysql from "mysql2";

import mongoose from "mongoose";

import bodyParser from "body-parser";

import Student from "./models/Student.js";


const app = express();



// MIDDLEWARE

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true }));



// MYSQL CONNECTION


const db = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "Ramit12@#",

    database: "studentdb"

});


db.connect((err) => {

    if (err) {

        console.log(err);

    } else {

        console.log("MySQL Connected");

    }

});


// MONGODB CONNECTION


mongoose.connect(
    "mongodb://127.0.0.1:27017/studentMongoDB"
)

.then(() => {

    console.log("MongoDB Connected");

})

.catch((err) => {

    console.log(err);

});


// HOME ROUTE


app.get("/", (req, res) => {

    res.send("MySQL + MongoDB CRUD Project Running");

});


// ======================
// ADD STUDENT
// ======================

app.post("/students/add", async (req, res) => {

    const {

        name,

        course,

        age,

        email,

        city

    } = req.body;


    // MYSQL INSERT

    const sql =
    "INSERT INTO students(name, course, age, email, city) VALUES (?, ?, ?, ?, ?)";


    db.query(

        sql,

        [name, course, age, email, city],

        async (err, result) => {

            if (err) {

                console.log(err);

                res.send("Insert Failed");

            } else {


                // MONGODB INSERT

                const student = new Student({

                    name,

                    course,

                    age,

                    email,

                    city

                });

                await student.save();

                res.send(
                    "Student Added in MySQL and MongoDB"
                );

            }

        }

    );

});


// GET ALL STUDENTS


app.get("/students", (req, res) => {

    const sql = "SELECT * FROM students";


    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

        } else {

            res.json(result);

        }

    });

});

// GET SINGLE STUDENT


app.get("/students/:id", (req, res) => {

    const sql =
    "SELECT * FROM students WHERE id=?";


    db.query(

        sql,

        [req.params.id],

        (err, result) => {

            if (err) {

                console.log(err);

            } else {

                res.json(result);

            }

        }

    );

});


// UPDATE STUDENT


app.put("/students/update/:id", (req, res) => {

    const {

        name,

        course,

        age,

        email,

        city

    } = req.body;


    const sql =
    "UPDATE students SET name=?, course=?, age=?, email=?, city=? WHERE id=?";


    db.query(

        sql,

        [

            name,

            course,

            age,

            email,

            city,

            req.params.id

        ],

        (err, result) => {

            if (err) {

                console.log(err);

            } else {

                res.send(
                    "Student Updated Successfully"
                );

            }

        }

    );

});


// DELETE STUDENT


app.delete("/students/delete/:id", (req, res) => {

    const sql =
    "DELETE FROM students WHERE id=?";


    db.query(

        sql,

        [req.params.id],

        (err, result) => {

            if (err) {

                console.log(err);

            } else {

                res.send(
                    "Student Deleted Successfully"
                );

            }

        }

    );

});


// SEARCH STUDENT


app.get("/students/search/:name", (req, res) => {

    const sql =
    "SELECT * FROM students WHERE name LIKE ?";


    db.query(

        sql,

        [`%${req.params.name}%`],

        (err, result) => {

            if (err) {

                console.log(err);

            } else {

                res.json(result);

            }

        }

    );

});



// SERVER


app.listen(3000, () => {

    console.log("Server running on port 3000");

});