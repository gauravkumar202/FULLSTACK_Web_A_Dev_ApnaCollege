// Object Literals.....
// const student = {
//        name: "Shradha",
//        age: 23,
//        marks: 94.4,
//        city: "Delhi"
// };


// Gussing Game..

let range = prompt("Enter range of number you want to guess.(Ex: 10)");
console.log(range);
let random = Math.floor(Math.random()*range)+1;
let guess = prompt("Now guess the number:");
while(true){
    if(guess=="quit"){
    console.log("you quitted");
    break;
    }

    if(guess == random){
        console.log("Congrats you won");
        break;
    }else if(random>guess){
        guess = prompt("hint: Your guess is too small, please try you can win");
    }else{
        guess = prompt("hint: Your guess is too large, please try you can win");
    }
}
console.log("The random number was: ", random);