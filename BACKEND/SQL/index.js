const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express(); 
const path = require("path");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'yash_app',
  password: 'Yashveer@2003'
});

let getRandomUser = () => {
  return [
    faker.string.uuid(), 
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};


// //inserting new data
// let q = "insert into user (id, username, email, password) values ?";
// // let users = [
// //   ["123a", "123_newuserz", "abc@gmail.comz", "abcz"],
// //   ["321b", "123_newuserb", "abcb@gmail.com", "abcb"],
// // ];

// let data = [];
// for(let i=1; i<=100;i++ ){
//   data.push(getRandomUser()); //100 fake user data
// }

// try{
//   connection.query(q,[data], (err, result) => {
//   if(err) throw err;
//   console.log(result);
// });
// }catch(err){
//   console.log(err);
// }
// connection.end(); 

app.get("/", (req,res) => {
  let q = `select count(*) from user`;
  try{
  connection.query(q, (err, result) => {
  if(err) throw err;
  let count = result[0]["count(*)"];
  res.render("home.ejs", {count});
});
}catch(err){
  res.send("some error occured");
}
});

app.get("/users", (req,res) => {
  let q = `select * from user`;
  try{
  connection.query(q, (err, result) => {
  if(err) throw err;
  let datas = result;
  res.render("users.ejs", {datas});
});
}catch(err){
  res.send("some error occured");
}
});
//edit route
app.get("/user/:id/edit", (req,res) => {
  let {id} = req.params;
  let q = `select * from user where id = '${id}'`;
  try{
  connection.query(q, (err, result) => {
  if(err) throw err;
  let datas = result[0];
  res.render("edit.ejs",{datas});
});
}catch(err){
  res.send("some error occured");
}
})
//update(DB) route
app.patch("/user/:id",(req,res) => {
  let {id} = req.params;
  let{password:formPass, username:newUsername} = req.body; 
  let q = `select * from user where id = '${id}'`;

  try{
  connection.query(q, (err, result) => {
  if(err) throw err;
  let datas = result[0];
  if(formPass != datas.password){
    res.send("WRONG PASSWORD");
  }else{
    let q2 = `update user set username = '${newUsername}' where id= '${id}' `;
    connection.query(q2, (err,result) => {
      if(err) throw err;
      res.redirect("/users");
    })
   }
});
}catch(err){
  res.send("some error occured");
}
});


app.listen("8080", () => {
  console.log("Listening at port 8080"); 
    
  }
);