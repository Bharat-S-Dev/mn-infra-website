// Smooth Scroll

// document.querySelectorAll('a[href^="#"]').forEach(link => {

//   link.addEventListener("click", function(e) {

//     e.preventDefault();

//     const target =
//       document.querySelector(this.getAttribute("href"));

//     target.scrollIntoView({
//       behavior: "smooth"
//     });

//   });

// });

// Navbar Shadow

// window.addEventListener("scroll", () => {

//   const navbar =
//     document.querySelector(".navbar");

//   if(window.scrollY > 50){
//     navbar.style.boxShadow =
//       "0 2px 10px rgba(0,0,0,.3)";
//   }
//   else{
//     navbar.style.boxShadow = "none";
//   }

// });

// console.log("MN Infra Website Loaded");









// ============================
// LOADER
// ============================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
});

// ============================
// AOS ANIMATION
// ============================

AOS.init({
    duration: 1000,
    once: true
});

// ============================
// STICKY HEADER EFFECT
// ============================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.background = "#001f3f";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.background = "rgba(0,0,0,0.2)";
        header.style.boxShadow = "none";
    }
});

// ============================
// COUNTER ANIMATION
// ============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText =
                `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 25);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});

// ============================
// IMAGE SLIDER
// ============================

let slideIndex = 0;

function showSlides() {

    let slides =
        document.getElementsByClassName("slides");

    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 4000);

}

showSlides();

// ============================
// SMOOTH SCROLL
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// ============================
// CONTACT FORM → WHATSAPP
// ============================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        form.querySelector('input[type="text"]').value;

    const phone =
        form.querySelector('input[type="tel"]').value;

    const service =
        form.querySelector('select').value;

    const message =
        form.querySelector('textarea').value;

    const whatsappMessage =
`Hello MN Infra Chemicals & Waterproofing,

Name: ${name}
Phone: ${phone}
Service: ${service}

Requirement:
${message}`;

    const whatsappURL =
`https://wa.me/919783212162?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    form.reset();

});

// ============================
// ACTIVE NAV LINK
// ============================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        const sectionHeight =
            section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});

// ============================
// SCROLL TO TOP BUTTON
// ============================

const topButton =
document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "scrollTopBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "100px";
topButton.style.left = "20px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0b74ff";
topButton.style.color = "#fff";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================
// CONSOLE MESSAGE
// ============================

console.log(
    "%cMN Infra Chemicals & Waterproofing Website Loaded Successfully",
    "color:green;font-size:16px;font-weight:bold;"
);


function trackWhatsApp(){

if(typeof gtag !== "undefined"){
gtag('event', 'whatsapp_click');
}

if(typeof fbq !== "undefined"){
fbq('track', 'Contact');
}

}


if("serviceWorker" in navigator){

window.addEventListener("load", () => {

navigator.serviceWorker
.register("sw.js")
.then(() => {
console.log("PWA Installed");
})
.catch(err => {
console.log(err);
});

});

}