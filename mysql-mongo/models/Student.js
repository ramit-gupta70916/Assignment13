import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: String,

    course: String,

    age: Number,

    email: String,

    city: String

});

const Student = mongoose.model(
    "Student",
    studentSchema
);

export default Student;