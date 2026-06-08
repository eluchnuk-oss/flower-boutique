const images = document.querySelectorAll(".gallery img");

const modal = document.getElementById("modal");

const modalImg = document.getElementById("modal-image");

const closeBtn = document.querySelector(".close");

images.forEach(image=>{

image.addEventListener("click",()=>{

modal.style.display="block";

modalImg.src=image.src;

});

});

closeBtn.onclick=()=>{

modal.style.display="none";

};

window.onclick=(e)=>{

if(e.target==modal){

modal.style.display="none";

}

};