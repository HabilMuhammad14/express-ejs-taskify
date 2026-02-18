import express from "express";
const router = express.Router();
import username from "../data/username.js"; 
import data from "../data/data.js";
import {Pool} from "pg";
import path from "path";
import { release } from "os";

router.use(express.static(path.join(path.resolve(), "public")));
router.use(express.json())

const pool = new Pool({
    user: "postgres", 
    host : "localhost", 
    database : "todo_db", 
    password : "postgres",
    post : 5432,
});

pool.connect((err, client, release) => {
    if (err){
        console.error("Error acquiring client", err.stack);
    }
    else {
        console.log("Connected to the database");
    }
});
router.get('/', (req, res) =>{
    res.render('pages/home', {title : username.get()})
})
router.post("/", (req, res) => {
    const newData = req.body
    data.push(newData)
    res.json({message : req.body.message})
});

export default router; 
