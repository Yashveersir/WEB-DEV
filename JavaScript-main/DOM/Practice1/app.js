// let para = document.createElement('p');
// para.innerText = "Hey I'm red!";
// let body = document.querySelector('body');
// body.appendChild(para);
// para.classList.add("red");

// let h3 = document.createElement('h3');
// h3.innerText = "I'm a blue in h3";
// body.appendChild(h3);
// h3.style.color = "blue";
// // h3.classList.add("blue");

// let div = document.createElement('div');
// let h1=document.createElement('h1');
// h1.innerText = "I'm in div";
// let p = document.createElement('p');
// p.innerText = "ME TOO";
// div.append(h1);
// div.append(p);
// div.classList.add("divc");

// body.appendChild(div);


// let btn = document.createElement('button');
// let input = document.createElement('input');
// btn.innerText = "click me";
// body.appendChild(btn);
// btn.style.border = "50px";
// input.getAttribute('placeholder');
// input.setAttribute('placeholder' , 'username');
// btn.getAttribute('id');
// btn.setAttribute('id', 'btn');
// body.appendChild(input);

// let abt = document.querySelector('#btn');
// abt.classList.add("bt");

// let h11 = document.createElement('h1');
// h11.innerText = "DOM Practice";
//  h11.classList.add("h1p");
// body.appendChild(h11);


// let p11 = document.createElement('p');
// p11.innerHTML = "Apna College <b> Delta </b>Practice";
// body.appendChild(p11);

let gcbtn = document.querySelector('#color');
let div = document.querySelector("div");
let h3 = document.querySelector('h3');
gcbtn.addEventListener("click", ( )=> {
    let randomcolor = getRandomColor();
    div.style.backgroundColor = randomcolor;
    h3.innerText = randomcolor;
    console.log(div);
})

function getRandomColor() {
    let red = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);

    let color = `rgb(${red},${blue},${green})`;
    return color;
}
