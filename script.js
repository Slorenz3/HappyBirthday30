// ======================================================
// London Surprise
// script.js
// Teil 1/3
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    initGiftBox();

    populateContent();

    startCountdown();

    initScrollAnimations();

});


// ======================================================
// GESCHENK ÖFFNEN
// ======================================================

function initGiftBox() {

    const gift = document.getElementById("giftBox");
    const loader = document.getElementById("loader");
    const website = document.getElementById("website");

    gift.addEventListener("click", () => {

        gift.classList.add("open");

        setTimeout(() => {
            loader.style.opacity = "0";
        }, 700);

        setTimeout(() => {

            loader.style.display = "none";

            website.classList.remove("hidden");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1500);

    });

}


// ======================================================
// INHALTE LADEN
// ======================================================

function populateContent() {

    loadHero();

    loadFlights();

    loadHotel();

    loadActivities();

    loadEnding();

    loadMap();

}


// ======================================================
// HERO
// ======================================================

function loadHero() {

    document.getElementById("heroTitle").textContent =
        content.hero.title;

    document.getElementById("heroText").innerHTML =
        content.hero.text
            .trim()
            .replace(/\n/g, "<br>");

}


// ======================================================
// FLÜGE
// ======================================================

function loadFlights() {

    const container =
        document.getElementById("flightCards");

    container.innerHTML = "";

    const flights = [
        content.flights.outbound,
        content.flights.inbound
    ];

    flights.forEach(flight => {

        const fromCode =
            flight.from.match(/\((.*?)\)/)[1];

        const toCode =
            flight.to.match(/\((.*?)\)/)[1];

        container.innerHTML += `

<div class="card flight-card">

    <h3>${flight.title}</h3>

    <div class="flight-route">

        <div class="flight-airport">

            <h4>${fromCode}</h4>

            <p>${flight.from}</p>

        </div>

        <div class="flight-arrow">

            ✈️

        </div>

        <div class="flight-airport">

            <h4>${toCode}</h4>

            <p>${flight.to}</p>

        </div>

    </div>

    <div class="flight-info">

        <div>

            <span>Datum</span>

            <strong>${flight.date}</strong>

        </div>

        <div>

            <span>Abflug</span>

            <strong>${flight.departure}</strong>

        </div>

        <div>

            <span>Airline</span>

            <strong>${flight.airline}</strong>

        </div>

        <div>

            <span>Durchgeführt von</span>

            <strong>${flight.operator}</strong>

        </div>

        <div>

            <span>Flugnummer</span>

            <strong>${flight.flightNumber}</strong>

        </div>

    </div>

    <div class="button-group">

        <a
            class="btn"
            href="${flight.link}"
            target="_blank">

            Fluginformationen

        </a>

    </div>

</div>

`;

    });

}


// ======================================================
// HOTEL
// ======================================================

function loadHotel() {

    const hotel = content.hotel;

    document.getElementById("hotelCard").innerHTML = `

<img
    class="hotel-image"
    src="assets/hotel.jpg"
    alt="${hotel.name}">

<div class="hotel-content">

    <h3>${hotel.name}</h3>

    <p>

        ${hotel.address}

        <br><br>

        Zimmer:

        <strong>${hotel.room}</strong>

    </p>

    <div class="button-group">

        <a
            class="btn"
            href="${hotel.website}"
            target="_blank">

            Hotel ansehen

        </a>

        <a
            class="btn"
            href="${hotel.maps}"
            target="_blank">

            Google Maps

        </a>

    </div>

</div>

`;

}
// ======================================================
// AKTIVITÄTEN
// ======================================================

function loadActivities() {

    const container = document.getElementById("activityGrid");

    container.innerHTML = "";

    content.activities.forEach(activity => {

        container.innerHTML += `

<div class="activity-card">

    <div class="activity-icon">

        ${activity.icon}

    </div>

    <h3>

        ${activity.title}

    </h3>

    <p>

        ${activity.text}

    </p>

</div>

`;

    });

}



// ======================================================
// ABSCHLUSSTEXT
// ======================================================

function loadEnding() {

    document.getElementById("endingText").innerHTML =
        content.ending
            .trim()
            .replace(/\n/g, "<br>");

}



// ======================================================
// GOOGLE MAPS
// ======================================================

function loadMap() {

    const iframe = document.getElementById("mapFrame");

    iframe.src =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(content.hotel.address) +
        "&t=&z=13&ie=UTF8&iwloc=&output=embed";

}



// ======================================================
// COUNTDOWN
// ======================================================

function startCountdown() {

    const targetDate = new Date(content.trip.start).getTime();

    updateCountdown();

    setInterval(updateCountdown, 1000);

    function updateCountdown() {

        const now = new Date().getTime();

        const distance = targetDate - now;

        if (distance <= 0) {

            document.getElementById("days").textContent = "0";
            document.getElementById("hours").textContent = "0";
            document.getElementById("minutes").textContent = "0";
            document.getElementById("seconds").textContent = "0";

            return;

        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) /
            1000
        );

        document.getElementById("days").textContent =
            String(days);

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");

    }

}
// ======================================================
// SCROLL ANIMATIONEN
// ======================================================

function initScrollAnimations() {

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    sections.forEach(section => {

        observer.observe(section);

    });

}



// ======================================================
// BILDER VORLADEN
// ======================================================

window.addEventListener("load", () => {

    const images = [

        "assets/hero.jpg",
        "assets/hotel.jpg"

    ];

    images.forEach(src => {

        const img = new Image();

        img.src = src;

    });

});



// ======================================================
// SMOOTH SCROLL FÜR INTERNE LINKS
// ======================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



// ======================================================
// JAHR IM FOOTER (OPTIONAL)
// ======================================================

const currentYear = new Date().getFullYear();

document.querySelectorAll(".current-year").forEach(el => {

    el.textContent = currentYear;

});



// ======================================================
// ENDE
// ======================================================