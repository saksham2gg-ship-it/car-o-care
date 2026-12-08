// ===========================================================
// Car-O-Care | script.js
// Simple JavaScript: mobile menu, service filter, gallery
// lightbox, footer year and the booking form (sends to WhatsApp)
// ===========================================================

// WhatsApp number of the business (country code 91 + number)
var WHATSAPP_NUMBER = "917428717700";

// 1. Mobile menu toggle
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// 2. Footer year
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 3. Services filter buttons
var filterButtons = document.querySelectorAll(".filter-btn");
var serviceCards = document.querySelectorAll(".service-card");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    var category = btn.getAttribute("data-filter");
    serviceCards.forEach(function (card) {
      if (category === "all" || card.getAttribute("data-category") === category) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

// 4. Gallery lightbox
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightboxImg");
var galleryImages = document.querySelectorAll(".gallery-grid img");
if (lightbox && lightboxImg) {
  galleryImages.forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  lightbox.addEventListener("click", function () {
    lightbox.classList.remove("open");
  });
}

// 5. Booking form -> opens WhatsApp with the details filled in
var bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var car = document.getElementById("car").value.trim();
    var service = document.getElementById("service").value;
    var date = document.getElementById("date").value;
    var message = document.getElementById("message").value.trim();
    var msg = document.getElementById("formMsg");

    if (name === "" || phone === "" || car === "" || service === "") {
      msg.textContent = "Please fill in your name, phone, car model and service.";
      return;
    }
    if (!/^[0-9+\s-]{10,15}$/.test(phone)) {
      msg.textContent = "Please enter a valid phone number.";
      return;
    }

    var text = "Hello Car-O-Care, I would like to book a service.%0A" +
      "Name: " + encodeURIComponent(name) + "%0A" +
      "Phone: " + encodeURIComponent(phone) + "%0A" +
      "Car: " + encodeURIComponent(car) + "%0A" +
      "Service: " + encodeURIComponent(service) + "%0A" +
      "Preferred date: " + encodeURIComponent(date || "Not decided") + "%0A" +
      "Message: " + encodeURIComponent(message || "-");

    msg.textContent = "Thank you! Opening WhatsApp to send your request...";
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text, "_blank");
    bookingForm.reset();
  });
}
