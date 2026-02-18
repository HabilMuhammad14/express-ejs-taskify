import express from "express";
import cors from "cors"
import loginRoute from "./routes/login.js";
import homeRoute from "./routes/home.js";
const app = express();
app.set("view engine", "ejs");

app.use(cors())
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));



app.use("/start", loginRoute);
app.use("/home", homeRoute);





app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
