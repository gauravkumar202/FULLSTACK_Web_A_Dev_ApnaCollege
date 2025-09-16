
// let btn = document.querySelector("button");
// let para = document.querySelector("#result");
// btn.addEventListener("click", async () => {
//     let fact = await getFacts();
//     console.log(fact);
//     para.innerText = fact;
// });


// let url = "https://catfact.ninja/fact";



// async function getFacts(){
//     try{
//         let res = await axios.get(url);
//         return res.data.fact;
//     }catch(err){
//         console.log(err);
//         return "No fact found";
//     }
// }

// Dog image API

let dogimg = document.querySelector("#dogimg");
let dogbtn = document.querySelector(".dogbtn");
dogbtn.addEventListener("click", async () =>{
    let img = await getdogs();
    console.log(img);
   dogimg.setAttribute("src" , img);
});

let urldog = "https://dog.ceo/api/breeds/image/random";

async function getdogs(){
    try{
        let res = await axios.get(urldog);
        return res.data.message;
    }catch(e){
        console.log("error occured");
    } 
}