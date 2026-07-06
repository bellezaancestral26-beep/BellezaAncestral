/*==================================================
        BELLEZA ANCESTRAL
        SCRIPT.JS
==================================================*/

"use strict";

/*==================================================
            SELECTORES
==================================================*/

const header = document.querySelector(".header");

const menuBtn = document.querySelector(".menu-btn");

const navbar = document.querySelector(".navbar");

const bottomItems = document.querySelectorAll(".bottom-item");

const contactForm = document.querySelector(".contact-form");

/*==================================================
            HEADER SCROLL
==================================================*/

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

        header.style.background = "rgba(255,255,255,.98)";

    }else{

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

        header.style.background = "rgba(255,255,255,.95)";

    }

});

/*==================================================
        MENÚ INFERIOR ACTIVO
==================================================*/

bottomItems.forEach(item => {

    item.addEventListener("click", () => {

        bottomItems.forEach(btn => {

            btn.classList.remove("active");

        });

        item.classList.add("active");

    });

});
/*==================================================
        MENÚ HAMBURGUESA
==================================================*/

if(menuBtn && navbar){

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

        menuBtn.classList.toggle("fa-bars");

        menuBtn.classList.toggle("fa-xmark");

    });

    /* Cerrar el menú al seleccionar una opción */

    document.querySelectorAll(".navbar a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuBtn.classList.add("fa-bars");

            menuBtn.classList.remove("fa-xmark");

        });

    });

}
/*==================================================
        VALIDACIÓN DEL FORMULARIO
==================================================*/

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if(input.value.trim() === ""){

                valid = false;

                input.style.borderColor = "#e53935";

            }else{

                input.style.borderColor = "#4CAF50";

            }

        });

        if(valid){

            alert("✅ ¡Gracias por contactarnos! Hemos recibido tu mensaje.");

            contactForm.reset();

            inputs.forEach(input => {

                input.style.borderColor = "#DDEBDD";

            });

        }else{

            alert("⚠️ Por favor completa todos los campos.");

        }

    });

}
/*==================================================
            BOTÓN VOLVER ARRIBA
==================================================*/

const scrollTopBtn = document.getElementById("scrollTopBtn");

if(scrollTopBtn){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 300){

            scrollTopBtn.classList.add("show");

        }else{

            scrollTopBtn.classList.remove("show");

        }

    });

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}
/*==================================================
        ANIMACIÓN AL HACER SCROLL
==================================================*/

const sections = document.querySelectorAll("section");

const revealSection = () => {

    const trigger = window.innerHeight * 0.85;

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < trigger){

            section.classList.add("show-section");

        }

    });

};

window.addEventListener("scroll", revealSection);

window.addEventListener("load", revealSection);
/*==================================================
            BUSCADOR DE PRODUCTOS
==================================================*/

const searchInput = document.getElementById("searchInput");

const productCards = document.querySelectorAll(".product-card");

if(searchInput){

    searchInput.addEventListener("keyup", () => {

        const text = searchInput.value.toLowerCase();

        productCards.forEach(card => {

            const product = card.innerText.toLowerCase();

            if(product.includes(text)){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }

        });

    });

}
/*========================================
        CONTADOR DEL CARRITO
========================================*/

const buyButtons = document.querySelectorAll(".buy-btn");

const cartCount = document.getElementById("cart-count");

let totalProducts = 0;

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        totalProducts++;

        cartCount.textContent = totalProducts;

    });

});
/*========================================
        ABRIR Y CERRAR CARRITO
========================================*/

const cartIcon = document.querySelector(".cart-icon");

const cartPanel = document.getElementById("cartPanel");

const closeCart = document.getElementById("closeCart");

if(cartIcon){

    cartIcon.addEventListener("click", ()=>{

        cartPanel.classList.add("active");

    });

}

if(closeCart){

    closeCart.addEventListener("click", ()=>{

        cartPanel.classList.remove("active");

    });

}
