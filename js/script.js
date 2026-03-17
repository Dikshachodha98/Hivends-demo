
function showAlert() {
    alert("Please Fill It");
}


const box = document.querySelector('.testimonial-box');

let position = 0;
const speed = 0.5;

box.innerHTML = box.innerHTML + box.innerHTML;

const totalWidth = box.scrollWidth / 2;

function scrollTestimonials() {
    position = position + speed;

    if (position >= totalWidth) {
        position = 0;
    }

    box.style.transform = `translateX(-${position}px)`;
    requestAnimationFrame(scrollTestimonials);
}

scrollTestimonials();

