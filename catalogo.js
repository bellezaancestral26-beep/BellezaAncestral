/*==================================================
            MENÚ MÓVIL
==================================================*/

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

        if (menuBtn.classList.contains("fa-bars")) {

            menuBtn.classList.remove("fa-bars");
            menuBtn.classList.add("fa-xmark");

        } else {

            menuBtn.classList.remove("fa-xmark");
            menuBtn.classList.add("fa-bars");

        }

    });

}
/*==================================================
            BOTÓN VOLVER ARRIBA
==================================================*/

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/*==================================================
            BUSCADOR DE PRODUCTOS
==================================================*/

const searchInput = document.querySelector(".search-box input");
const products = document.querySelectorAll(".product-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        products.forEach(product => {

            const name = product.querySelector("h3").textContent.toLowerCase();

            const description = product.querySelector("p").textContent.toLowerCase();

            if (name.includes(value) || description.includes(value)) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

}
/*==================================================
            FILTRO POR CATEGORÍAS
==================================================*/

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.category;

        products.forEach(product => {

            if (

                category === "todos" ||

                product.dataset.category === category

            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});
/*==================================================
            CARRITO DE COMPRAS
==================================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product = button.closest(".product-card");

        if(!product) return;

        const name = product.querySelector("h3").textContent;

        const price = product.querySelector(".price").textContent;

        const image = product.querySelector("img").src;

        cart.push({

            name,

            price,

            image,

            quantity:1

        });

        localStorage.setItem("cart", JSON.stringify(cart));

        showNotification(name + " agregado al carrito 🛒");

        updateCartCount();

    });

});
/*==================================================
            CONTADOR DEL CARRITO
==================================================*/

const cartCount = document.getElementById("cart-count");

function updateCartCount(){

    if(!cartCount) return;

    let total = 0;

    cart.forEach(item => {

        total += item.quantity;

    });

    cartCount.textContent = total;

}

/*==========================
        INICIAR CONTADOR
==========================*/

updateCartCount();
/*==================================================
        ANIMACIÓN AL HACER SCROLL
==================================================*/

const animatedElements = document.querySelectorAll(

    ".product-card, .benefit-card, .promo-card"

);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});

animatedElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});
/*==================================================
            EFECTOS FINALES
==================================================*/

/*==========================
        MENÚ ACTIVO
==========================*/

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});

/*==========================
        MENSAJE CARRITO
==========================*/

function showNotification(message){

    const notification = document.createElement("div");

    notification.className = "notification";

    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.classList.add("show");

    },100);

    setTimeout(() => {

        notification.classList.remove("show");

        setTimeout(() => {

            notification.remove();

        },300);

    },2500);

}