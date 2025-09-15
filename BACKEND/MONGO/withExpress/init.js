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

let allChats = [
    {
        from: "Yash",
        to: "Raj",
        msg: "Send me notes",
        created_at: new Date()
    },
    {
        from: "Tejus",
        to: "Raj",
        msg: "Hello",
        created_at: new Date()
    },
    {
        from: "Yash",
        to: "Ojush",
        msg: "Kaha haik",
        created_at: new Date()
    }
];

Chat.insertMany(allChats);