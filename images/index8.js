
       //  const myName = document.getElementById("showMyName");
       //  const btn = document.getElementById("btn");

       //  const showMyName = () =>{
       //         myName.innerHTML="Loading...";
       //         setTimeout(()=> {
       //          myName.innerHTML="Sohel Abbasi"
       //         },2000);

       //  }
       //  btn.addEventListener("click",showMyName);

       // perfect number
let n = 145;

let temp=n;
if (strong(n) == temp)
    console.log(n,"is a strong number");
    else
    console.log(n,"not a Strong number");

function factorial(n){
     let fact = 1;
     while(n!=0){
       fact*=n;
       n--;
     }
     return fact;
}

function strong(n){
       let strong = 0;
       while(n!=0){
              let re = n%10;
              strong+= factorial(re);
              n/=10;
       }
       return strong;
}
