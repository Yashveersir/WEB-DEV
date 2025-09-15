const mongoose = require('mongoose');
main()
    .then((res) => {
        console.log("Connection sucessful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("User", userSchema);

//insert

const user1 = new User({ 
    name: "yash", 
    email: "yash1@gmail.com", 
    age: 19 
});
const user2 = new User({
    name: "raj", 
    email: "raj2@gmail.com", 
    age: 18 
});
// user1.save();
// user2.save();
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });
//for inserting many
// User.insertMany([{},{},{}])

//find

// User.find().then((data)=>{
//     console.log(data);
// })
// .catch((err) => {
//     console.log(err);
// })

// User.find({age:{$gt:18}}).then((data)=>{
//     console.log(data);
// })
// .catch((err) => {
//     console.log(err);
// })

//update

// User.updateOne({name:"yash"},{age:21}) //similarly updateMany()
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });

//find and update to print value on console
User.findOneAndUpdate({name:"yash"},{age:35},{new: true}) //new option is used to print updated value
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
});
//similarly findByIdAndUpdate

//delete
User.deleteOne();
User.deleteMany();

//also do find and delete as above
