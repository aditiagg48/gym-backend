const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://gymowner:gym123@aditiagg48.3cvfqfo.mongodb.net/?appName=aditiagg48")
.then(() => console.log("Connected"))
.catch((err) => console.log(err));