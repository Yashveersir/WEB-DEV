const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const{ v4: uuidv4 } = require('uuid');
let methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.listen(port, () => {
    console.log("Listening at port : 8080");
});

app.use(express.urlencoded({extende : true}));
//connecting view folder
app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "views"));
//connecting public folder
app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id:uuidv4(),
        username: "Yash",
        content: "I love coding"
    },
    {
        id:uuidv4(),
        username: "Raj",
        content: "I love playing games"
    },
    {
        id:uuidv4(),
        username: "YashRaj",
        content: "I love talking"
    },
]
//opening new page template
app.get("/posts", (req,res) => {
    res.render("index.ejs", {posts});
})
//posting new post to main screen
app.post("/posts", (req,res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts");
})
// opening new page to create post
app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
});
//showing post in detail
app.get("/posts/:id", (req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", {post});
});
//updating posts
app.patch("/posts/:id", (req,res) => {
    let {id} = req.params; 
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    res.redirect("/posts");
});
app.get("/posts/:id/edit", (req,res) => {
    let {id} = req.params; 
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs" ,{post}); 
    
})
app.delete("/posts/:id",(req,res) => {
    let {id} = req.params;
    posts = posts.filter((P) => id !== P.id);
    res.redirect("/posts");
})