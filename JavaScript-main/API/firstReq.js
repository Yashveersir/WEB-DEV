
let btn = document.querySelector("button");
let p = document.querySelector("p");
let btn2 = document.querySelector("#img-btn");
let Img = document.querySelector("#img");

btn.addEventListener("click", async () => {
    let txt = await getFact();
    p.innerText = txt;
    }
)
btn2.addEventListener("click", async () => {
    let link = await getImg();
        Img.setAttribute(" src", link);
    }
)

let url = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random";
// fetch(url)
// .then((res) => {
//     return res.json()
// })
// .then((data) => {
//     console.log("dat1 = ",data.fact); 
//     return fetch(url);
// })
// .then((res) => {
//     return res.json();
// })
// .then((data) => {
//     console.log("data2 = ",data.fact);
// })
// .catch((err) => {
//     console.log("Error-", err);
// });

//using async and await

// async function getFact(){
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);

//         let res2 = await fetch(url);
//         let data2 = await res2.json();
//         console.log(data2.fact);
//     } catch (e) {
//         console.log("error - ",e);
//     }
//     console.log("Bye");
// }

//using axios

async function getFact() {
    try {
        let res = await axios.get(url);
        return res.data.fact;
    } catch(e) {
        console.log("error - ",e);
        return "No fact found";
    }
}
async function getImg() {
    try {
        let res = await axios.get(url2);
        return res.data.message;
    } catch(e) {
        console.log("error - ",e);
        return "No img found";
    }
}



