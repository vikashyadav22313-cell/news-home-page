const menu=document.querySelector(".menu");
const menuBox=document.querySelector(".menu-box");
const close=document.querySelector(".remove");
menu.addEventListener("click",()=>{
menuBox.style.display="block";
})
close.addEventListener("click",()=>{
menuBox.style.display="none";
})