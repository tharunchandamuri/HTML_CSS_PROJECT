
/* HAMBURGER */

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.onclick = () => {
nav.classList.toggle("show");
};


/* IMAGE GALLERY */

const images = [
"assets/perfume1.png",
"assets/perfume2.png",
"assets/perfume3.png",
"assets/perfume4.png"
];

let index = 0;

function changeImage(i){
index = i;
document.getElementById("mainImage").src = images[index];
}

function nextImage(){
index++;
if(index >= images.length) index = 0;
changeImage(index);
}

function prevImage(){
index--;
if(index < 0) index = images.length-1;
changeImage(index);
}



/* ADD TO CART LINK CHANGE */

const fragrance = document.querySelectorAll('input[name="fragrance"]');
const purchase = document.querySelectorAll('input[name="purchase"]');

const cartLink = document.getElementById("cartLink");

function updateCart(){

let fragranceValue = document.querySelector('input[name="fragrance"]:checked').value;
let purchaseValue = document.querySelector('input[name="purchase"]:checked').value;

cartLink.href = "#cart-" + purchaseValue + "-" + fragranceValue;

}

fragrance.forEach(r => r.addEventListener("change", updateCart));
purchase.forEach(r => r.addEventListener("change", updateCart));

updateCart();



/* COUNTING ANIMATION */

const counters = document.querySelectorAll(".count");

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

const counter = entry.target;
const target = +counter.dataset.target;

let count = 0;

const update = () => {

count++;

counter.innerText = count;

if(count < target){
requestAnimationFrame(update);
}

};

update();

}

});

});

counters.forEach(counter => observer.observe(counter));
