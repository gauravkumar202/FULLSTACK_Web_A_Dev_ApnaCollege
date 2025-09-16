// console.log("Hello form js!");
// let name = prompt("Enter your name: ");
// console.log(name);
// let firstname = prompt("Enter your first name: ");
// let lastname = prompt("Enter last name");
// console.log("Welcome",firstname,lastname);

// let n = prompt("Enter the number:");
// n= parseInt(n);
// for(let idx=1; idx<=10; idx++){
//     console.log(idx*n);
// }

//Guss the movie Game
// let movie = "avatar";
// let guess = prompt("Guess the movie!!");
// while((guess!=movie) && (guess!="quit")){
//     console.log("WRONG");
//     guess = prompt("Please guess the movie again.");
// }
// if(guess==movie){
//     console.log("congrats");
// }else{
//     console.log("you Quited");
// }

// let fruits = ["apple","banana","litchi","mango"];
// for(let idx=0; idx<fruits.length; idx++){
//     console.log(idx+": "+fruits[idx]);
// }
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// Todo App

let todo = [];
let req = prompt("Please enter your request");

while(true){
    if(req=="quit"){
        console.log("quitting todo");
        break;
    }

    if(req=="list"){
        console.log("-------------------------");
       for(let idx=0; idx<todo.length; idx++){
            console.log(idx+": "+todo[idx]);
       }
        console.log("-------------------------");
    }else if(req=="add"){
        let tasknew = prompt("Enter the task you want to add");
        todo.push(tasknew);
        console.log("task added");
    }else if(req=="delete"){
        let didx = prompt("Enter the deleting index");
        todo.splice(didx,1);
        console.log("task deleted");
    }else{
        console.log("Wrong request");
    }
    req = prompt("Please enter your new request");
}
