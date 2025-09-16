// Practice Questions

let para1 = document.createElement("p");
document.querySelector("body").append(para1);
para1.style.color = "red";
para1.innerHTML = "Hey i am red";

let h3 = document.createElement("h3");
h3.innerHTML = "I'm a blue h3!";
h3.style.color = "blue";
document.querySelector("body").append(h3);

let divp = document.createElement("div");
document.querySelector("body").append(divp);
divp.style.height = "10rem";
divp.style.width = "10rem";
divp.style.border = "0.25rem solid black";
divp.style.backgroundColor = "pink";

let dh1 = document.createElement("h1");
dh1.innerHTML = "I'am in a div";
divp.append(dh1);

let dp = document.createElement("p");
dp.innerHTML = "Me too inside div";
divp.append(dp);


// Event Listeners.
let btn = document.querySelector("button");
btn.addEventListener("click", () => alert("I was clicked"));