// Practice question 2.
// function rollaDice(){
//      let value = Math.floor(Math.random()*6)+1;
//      console.log(value);
// }
//  rollaDice();

//  let square = (n) => {
//      return n*n;
//  };


//  practice Question.
//  let id = setInterval(() => {
//      console.log("Hello World!");
//  },2000);

// setTimeout(() => {
//      clearInterval(id);
// }, 10000);

let nums = [10,20,30,40];
let ans = nums.every((el) => (el % 10 == 0));
console.log(ans);