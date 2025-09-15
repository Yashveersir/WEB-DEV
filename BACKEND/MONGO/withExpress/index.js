const express = require("express");
const app = express();
const methodOverride = require("method-override");

const path = require("path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
main()
    .then(() => {
        console.log("Connection sucessful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


app.listen(8080, () => {
    console.log("Server is listening at port 8080");
}); 

//Index route
app.get("/chats", async(req,res) => {
    let chats = await Chat.find();
    res.render("index.ejs",{chats});
})
//new chat route
app.get("/chats/new", (req,res) => {
    res.render("newChat.ejs");
})
//create route
app.post("/chats", (req,res) => {
    let {from, to, msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });
    newChat.save()
    .then(() => {console.log("Chat was saved")})
    .catch(err => {console.log(err)});
    res.redirect("/chats");
});
//edit route
app.get("/chats/:id/edit", async(req,res) => {
    let {id} = req.params;
    let chat =await Chat.findById(id);
    res.render("edit.ejs", {chat});
})
//update route
app.put("/chats/:id",async (req,res) => {
    let {id} = req.params;
    let {msg: newMsg} = req.body;
    let updatedChat =await Chat.findByIdAndUpdate(id, {msg:newMsg}, {runValidators:true, new:true});
    res.redirect("/chats");
})
//destroy route
app.delete("/chats/:id",async (req,res) => {
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
})

app.get("/", (req,res) => {
    res.send("Root is Working");
})