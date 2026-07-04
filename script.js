// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".about-content, .education-card, .skill-card, .internship-card, .project-card, .workshop-card, .contact-info, .contact-form"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ================= PROJECT IMAGE POPUP =================

const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

let currentImages = [];
let currentIndex = 0;

function openGallery(images, index = 0){
    currentImages = images;
    currentIndex = index;
    modal.style.display = "flex";
    modalImg.src = currentImages[currentIndex];
}

function showImage(index){
    if(index < 0){
        currentIndex = currentImages.length - 1;
    }else if(index >= currentImages.length){
        currentIndex = 0;
    }else{
        currentIndex = index;
    }

    modalImg.src = currentImages[currentIndex];
}

document.querySelector(".prev").onclick = function(){
    showImage(currentIndex - 1);
}

document.querySelector(".next").onclick = function(){
    showImage(currentIndex + 1);
}

closeBtn.onclick = function(){
    modal.style.display = "none";
}

window.onclick = function(e){
    if(e.target == modal){
        modal.style.display = "none";
    }
}
