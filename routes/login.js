import express from "express";
// import username from "../data/username.js";
const router = express.Router();
import username from "../data/username.js";


router.get('/', (req,res) =>{
    res.render('pages/login')
})


router.post('/', (req, res) => {
  let inputname = req.body.username
  if (!inputname || inputname.trim() === "") {
    return res.json({ success: false, message: "Nama harus diisi" });
  }
  username.set(inputname); 
  res.json({
    success: true,                
    message: "Berhasil Login!",
    redirect: "/home"
  });
});

export default router;