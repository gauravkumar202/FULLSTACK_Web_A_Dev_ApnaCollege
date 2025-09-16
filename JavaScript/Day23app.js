// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     let h1 = document.querySelector("h1");
//     let randomColor = getRandomColor();
//     h1.innerText = randomColor;

//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor;
// });


// function getRandomColor(){
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;
// }


//  Bulding TODO App.

// let btntask = document.querySelector("button");
// let inp = document.querySelector("input");
// let ul = document.querySelector("ul");
// btntask.addEventListener("click", function(){
//     let delbtn = document.createElement("button");
//     let li = document.createElement("li");
//             delbtn.innerText = "delete";
//             delbtn.classList.add("delete");
//             li.innerText = inp.value;
//             ul.appendChild(li);
//             li.appendChild(delbtn);
//             inp.value = "";

// });

// ul.addEventListener("click", function(event){
//     if(event.target.nodeName == "BUTTON"){
//         let listItem = event.target.parentElement;
//         listItem.remove();
//     }
// });

// delbtn.addEventListener("click", function(){
//         ul.removeChild(li);
// });

let url = "https://catfact.ninja/fact";
fetch(url)
.then((res) => {
    console.log(res);
    return res.json();
})
.then((data) => {
    console.log(data.fact);
})
.catch((err) => {
    console.log("Not correct" ,err);
});