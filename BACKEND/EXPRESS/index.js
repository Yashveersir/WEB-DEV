const express = require("express");
const app = express();
let port = 8080;
// listening to request
app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
})
// // app.use((req, res) => {
// //     // console.log(req);
// //     console.log("request recived");
// //     let code = "<h1>Fruits</h1><ul><li>apple</li><li>orange</li></ul>"
// //     // sending response
// //     res.send(code);
// // })
// // routing
// app.get("/apple", (req,res) => {
//     res.send({
//         name : "apple",
//         color :"red"
//     })
 
// });
// app.post("/", (req,res) => {
//     res.send("you send a post request");
// });

//path parametre
// app.get("/:username/:id", (req, res) => {
//     let {username, id} = req.params;
//     let htmlStr = `<h1>This account belog to @${username} and his id is ${id}</h1>`;
//     res.send(htmlStr);
// })

//query
app.get("/search", (req, res) => {
    let {q} = req.query;
    res.send(`search result for query is ${q} `);
});