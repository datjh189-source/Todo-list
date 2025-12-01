console.log("hello world");
const dat = 100;
const jh = 99;
for(let i = 0 ; i < dat; i++){
    console.log("số : " , i);
}

const a = document.querySelectorAll("input");
console.log(a);
let sum = 0;

// function btn() {
//     for(let k = 1 ; k < 100 ; k++){

//     console.log("Bạn đã thêm thành công lần : ", k );
//     break;
// }
//   return k+=1;
// }
//-----------------------------------------------
const D = document.getElementById("btn");
const L = document.getElementById("hd");
// D.addEventListener("click", function(){
//   console.log("Bạn đã thêm thành công ")
// })

D.addEventListener("click", ()=>{
  console.log("Bạn đã đổi thành công ");
  L.innerText = "Kế Hoạch";
});