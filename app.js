


localStorage.setItem("email", "example123@gmail.com");

let email = localStorage.getItem("email");

localStorage.removeItem("email");

console.log(email);





const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

function checkAuthState() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const username = localStorage.getItem('username') || 'User';

    const loggedOutView = document.getElementById('loggedOutView');
    const loggedInView = document.getElementById('loggedInView');
    const navUsername = document.getElementById('navUsername');

    if (isLoggedIn) {
        loggedOutView.classList.add('hidden');
        loggedInView.classList.remove('hidden');
        navUsername.innerText = username;
    } else {
        loggedInView.classList.add('hidden');
        loggedOutView.classList.remove('hidden');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    checkAuthState(); // State refresh
    alert('Logged Out Successfully');
}

// Page load hone par check function run karein
// window.addEventListener('DOMContentLoaded', checkAuthState);

// let product1 = document.getElementById("product-1")
// let product2 = document.getElementById("product-2")
// let product3 = document.getElementById("product-3")
// let product4 = document.getElementById("product-4")
// let product5 = document.getElementById("product-5")
// let product6 = document.getElementById("product-6")

// product1.addEventListener('click', () => { window.location.href = "./cart/p1-detail.html" })
// product2.addEventListener('click', () => { window.location.href = "./cart/p2-detail.html" })
// product3.addEventListener('click', () => { window.location.href = "./cart/p3h-detail.html" })
// product4.addEventListener('click', () => { window.location.href = "./cart/p4h-detail.html" })
// product5.addEventListener('click', () => { window.location.href = "./cart/p5h-detail.html" })
// product6.addEventListener('click', () => { window.location.href = "./cart/p6h-detail.html" })



// const contactForm = document.getElementById('contactForm');
// const formStatus = document.getElementById('formStatus');

// contactForm.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const name = document.getElementById('name').value.trim();
//     formStatus.textContent = `Shukriya ${name}! Aapka message receive ho gaya hai.`;
//     contactForm.reset();
// });


let container = document.getElementById("productsContainer")


async function getProducts(params) {
    try {

        let response = await fetch("https://dummyjson.com/products", {
            method: 'GET'
        })

        let data = await response.json()


        console.log(data);

        for (let i = 0; i < data.products.length; i++) {
            let products = `
                             <div class="feature-card" id="product-${data.products[i].id}">
                                <img src="${data.products[i].images[0]}"
                                    alt="Adidas Shoes">
                                <h2>${data.products[i].title}</h2>
                                <p>${data.products[i].description}</p>
                                <p>RS. ${data.products[i].price}</p>
                                <p style="color: #ffa500;">Rating: ${data.products[i].rating}</p>
                            </div>
            `

            container.innerHTML += products
        }

    }

    catch {
        console.log("error")
    }

}

getProducts()