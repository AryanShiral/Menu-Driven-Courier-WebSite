// script.js
function showSection(id) {
document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
document.getElementById(id).classList.add('active');
}


function trackQuick() {
let id = document.getElementById('quickTrackId').value;
document.getElementById('quickTrackResult').innerText = id ? `Status for ${id}: In Transit` : "Please enter a Tracking ID.";
}


function trackShipment() {
let id = document.getElementById('trackId').value;
document.getElementById('trackResult').innerText = id ? `Package ${id} is Out for Delivery.` : "Enter a Tracking ID.";
}


function calculatePrice() {
let weight = document.getElementById('weight').value;
let distance = document.getElementById('distance').value;
if (weight && distance) {
let price = (weight * 10) + (distance * 2);
document.getElementById('priceResult').innerText = `Estimated Price: ₹${price}`;
} else {
document.getElementById('priceResult').innerText = "Please enter weight and distance.";
}
}