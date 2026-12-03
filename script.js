
const form = document.getElementById("nameForm");

const intro = document.getElementById("introScreen");

const letter = document.getElementById("letterScreen");

const nameInput = document.getElementById("visitorName");

const nameOutput = document.getElementById("nameOutput");

const petalLayer = document.getElementById("petalLayer");

const backButton = document.getElementById("backButton");

let petalTimer;


/* SUBMIT NAMA */

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) return;

    nameOutput.textContent = name;

    intro.classList.add("hidden");

    letter.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    revealMessages();

    startPetals();

});


/* EFEK TULISAN MUNCUL PERLAHAN */

function revealMessages() {

    const items = [
        ...letter.querySelectorAll(".reveal")
    ];

    items.forEach((item, index) => {

        item.classList.remove("visible");

        setTimeout(() => {

            item.classList.add("visible");

        }, 250 + index * 430);

    });

}


/* MEMBUAT KELOPAK BUNGA */

function createPetal() {

    const petal = document.createElement("span");

    petal.className = "petal";

    const flowers = ["🌹", "❀", "🌸"];

    petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (13 + Math.random() * 15) + "px";

    petal.style.animationDuration =
        (7 + Math.random() * 7) + "s";

    petalLayer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 15000);

}


/* MENJALANKAN ANIMASI */

function startPetals() {

    if (petalTimer) return;

    for (let i = 0; i < 12; i++) {

        setTimeout(createPetal, i * 250);

    }

    petalTimer = setInterval(createPetal, 650);

}


/* TOMBOL KEMBALI */

backButton.addEventListener("click", function() {

    letter.classList.add("hidden");

    intro.classList.remove("hidden");

    nameInput.value = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (petalTimer) {

        clearInterval(petalTimer);

        petalTimer = null;

    }

    petalLayer.innerHTML = "";

});
