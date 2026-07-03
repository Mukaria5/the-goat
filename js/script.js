const progress=document.querySelector(".progress-fill");

window.addEventListener("scroll",()=>{

const scrollTop=window.scrollY;

const height=document.documentElement.scrollHeight-window.innerHeight;

const progressWidth=(scrollTop/height)*100;

progress.style.width=progressWidth+"%";

});
const heroImage=document.querySelector(".image img");

document.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/45;

const y=(window.innerHeight/2-e.clientY)/45;

heroImage.style.transform=`translate(${x}px,${y}px)`;

});
const topButton=document.querySelector(".back-top");

topButton.addEventListener("click",(e)=>{

e.preventDefault();

window.scrollTo({

top:0,

behavior:"smooth"

});

});