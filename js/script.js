// display the list 
const icon_bar=document.querySelector('.fa-bars-staggered');
const icon_list=document.querySelector('.nav ul');
icon_bar.addEventListener('click',function(){
    icon_list.classList.toggle('active');
    icon_bar.classList.toggle('fa-xmark');
    icon_bar.classList.toggle('fa-bars-staggered');
});


//  display portfolio
// the ul list
const frontend=document.querySelector('.frontend-dev');  //frontend
const backend=document.querySelector('.full-dev');   //all
const fullstack=document.querySelector('.all-dev');  // frontendd backend

const webfrontend=document.querySelectorAll('.Frontend');
const webbackend=document.querySelectorAll('.full');
const webfullstack=document.querySelectorAll('.all');
frontend.addEventListener('click',function(){
    // console.log("clicked frontend");
    webfrontend.forEach((frontend) => {
       frontend.style.display='block';
    });
    webbackend.forEach((backend) => {
        backend.style.display='none';
    });
    webfullstack.forEach((fullstack) => {
        fullstack.style.display='none';
    });;

});
backend.addEventListener('click',function(){
    // console.log("clicked backend");
    webfrontend.forEach((frontend) => {
        frontend.style.display='none';
     });
     webbackend.forEach((backend) => {
         backend.style.display='block';
     });
     webfullstack.forEach((fullstack) => {
         fullstack.style.display='none';
     });;

});
fullstack.addEventListener('click',function(){
    // console.log("clicked fullstack");
    webfrontend.forEach((frontend) => {
        frontend.style.display='block';
     });
     webbackend.forEach((backend) => {
         backend.style.display='block';
     });
     webfullstack.forEach((fullstack) => {
         fullstack.style.display='block';
     });;

});
