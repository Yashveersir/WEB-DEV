const express = require("express");
const app = express();
const port = 8080;

app.set("view engine", "ejs");  
// app.set("views",path.join(__dirname, "/views"));
app.use(express.static("public"));
app.listen(port, () => {
    console.log(`listening on port ${port}`);
});

app.get("/", (req, res) => {
    res.render("home.ejs");
});

app.get("/rolldice", (req,res) => {
    let diceVal = Math.floor((Math.random() * 6) + 1);
    res.render("rolldice", {num: diceVal});
})

// app.get("/ig/:username", (req,res) => {
//     let {username} = req.params;
//     let followers = ["Rahul","Tejas","Ojus","Raj"];
//     res.render("instagram.ejs", {username, followers});
// }) 
app.get("/ig/:username", (req,res) => {
    let {username} = req.params;
    let instaData = require("./data.json");
    const data = instaData[username];
    if(data){
        res.render("instagram.ejs", {data});
    }else{
        res.render("error.ejs");
    }
    
}) 