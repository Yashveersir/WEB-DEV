const { default: mongoose } = require("mongoose");

main()
    .then((res) => {
        console.log("Connection sucessful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type: String,
    },
    price:{
        type: Number,
        min:[1,"Price is too low"],
    }
});
const Book = mongoose.model("Book",bookSchema);

let book1 = new Book({
    title:"Mathematics XII",
    author: "RD Sharma",
    price: 550,
});

book1.save()
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
})