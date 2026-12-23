const destinations = [
    { id: 1, country: "Italy", city: "Rome", price: 1200, rating: 4.8, category: "Europe", duration: 7, discount: 15, image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80", description: "A beautiful city full of history." },
    { id: 2, country: "France", city: "Paris", price: 1500, rating: 4.9, category: "Europe", duration: 6, discount: 20, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80", description: "Visit famous landmarks and cafés." },
    { id: 3, country: "Japan", city: "Tokyo", price: 2000, rating: 4.9, category: "Asia", duration: 10, discount: 10, image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80", description: "A modern city with amazing culture." },
    { id: 4, country: "UAE", city: "Dubai", price: 1800, rating: 4.7, category: "Asia", duration: 5, discount: 25, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80", description: "Beautiful buildings and beaches." },
    { id: 5, country: "Greece", city: "Santorini", price: 1100, rating: 4.8, category: "Europe", duration: 7, discount: 15, image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80", description: "An island with beautiful sunsets." },
    { id: 6, country: "USA", city: "New York", price: 2200, rating: 4.9, category: "America", duration: 8, discount: 10, image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=80", description: "Explore famous streets and museums." },
    { id: 7, country: "Spain", city: "Barcelona", price: 1300, rating: 4.6, category: "Europe", duration: 6, discount: 20, image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80", description: "Enjoy beaches and architecture." },
    { id: 8, country: "Thailand", city: "Phuket", price: 1400, rating: 4.7, category: "Asia", duration: 9, discount: 15, image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=900&q=80", description: "A tropical place with clear water." },
    { id: 9, country: "Turkey", city: "Istanbul", price: 900, rating: 4.5, category: "Europe", duration: 5, discount: 10, image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80", description: "A city between two continents." },
    { id: 10, country: "UK", city: "London", price: 1600, rating: 4.8, category: "Europe", duration: 7, discount: 15, image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80", description: "Visit museums and historic places." },
    { id: 11, country: "Egypt", city: "Cairo", price: 1000, rating: 4.6, category: "Africa", duration: 6, discount: 20, image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=900&q=80", description: "Discover the ancient pyramids." },
    { id: 12, country: "Maldives", city: "Male", price: 2500, rating: 5.0, category: "Asia", duration: 8, discount: 25, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80", description: "Relax on beautiful tropical islands." }
];
let favorites = [];
function getPrice(place) {
    return Math.round(place.price - place.price * place.discount / 100);
}
function createCard(place) {
    const card = document.createElement("article");
    card.className = "destination-card";
    const saved = favorites.some(item => item.id === place.id);
    card.innerHTML = `
        <div class="card-image-wrap">
            <img src="${place.image}" alt="${place.city}, ${place.country}" loading="lazy">
            <span class="discount-label">SAVE ${place.discount}%</span>
        </div>

        <div class="card-info">
            <div class="card-topline">
                <span class="card-location">${place.country} · ${place.category}</span>
                <span class="card-rating">★ ${place.rating}</span>
            </div>

            <h3>${place.city}</h3>
            <p class="card-description">${place.description}</p>
            <p class="card-details">${place.duration} days &nbsp;·&nbsp; Suggested trip</p>

            <div class="card-bottom">
                <p class="card-price">
                    $${getPrice(place)}
                    <span class="old-price">$${place.price}</span>
                    <br>
                    <span class="price-note">per traveler</span>
                </p>
            </div>

            <div class="card-buttons">
                <button class="details-button" type="button">View details ↗</button>
                <button class="wishlist-button" type="button">
                    ${saved ? "♥ Saved" : "♡ Save place"}
                </button>
            </div>
        </div>
    `;

    card.querySelector(".details-button")
        .addEventListener("click", () => viewDetails(place.id));
    card.querySelector(".wishlist-button")
        .addEventListener("click", () => addToWishlist(place.id));
    return card;
}
function showDestinations(places, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";
    if (places.length === 0) {
        if (elementId === "favoritesList") {
            container.innerHTML = `
                <div class="empty-state">
                    <span>♡</span>
                    <h3>Your wish list is waiting</h3>
                    <p>Tap the heart on any destination to save it here.</p>
                </div>
            `;
        } else {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No destinations found</h3>
                    <p>Try another city, country or region.</p>
                </div>
            `;
        }
        return;
    }
    places.forEach(place => {
        container.appendChild(createCard(place));
    });
}
function addToWishlist(id) {
    const place = destinations.find(item => item.id === id);
    const exists = favorites.some(item => item.id === id);
    favorites = exists
        ? favorites.filter(item => item.id !== id)
        : [...favorites, place];

    refreshDestinations();
}
function searchDestinations() {
    const query = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();
    return destinations.filter(place =>
        place.city.toLowerCase().includes(query) ||
        place.country.toLowerCase().includes(query) ||
        place.category.toLowerCase().includes(query)
    );
}
function refreshDestinations() {
    showDestinations(searchDestinations(), "destinationList");
    showDestinations(
        destinations.filter(place => place.discount >= 15),
        "offersList"
    );
    showDestinations(favorites, "favoritesList");
}
document.getElementById("searchInput")
    .addEventListener("input", () => {
        showDestinations(searchDestinations(), "destinationList");
    });
const select = document.getElementById("destinationSelect");
destinations.forEach(place => {
    const option = document.createElement("option");

    option.value = place.id;
    option.textContent = place.city + ", " + place.country;

    select.appendChild(option);
});

document.getElementById("bookingForm")
    .addEventListener("submit", event => {
        event.preventDefault();
        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("email").value.trim();
        const place = destinations.find(
            item => item.id === Number(select.value)
        );
        const travelers = Number(
            document.getElementById("travelers").value
        );
        const days = Number(
            document.getElementById("days").value
        );

        if (!place) {
            alert("Please choose a destination.");
            return;
        }
        const total = getPrice(place) * travelers;
        alert(
            "Your trip request is ready! ✦" +
            "\n\nName: " + name +
            "\nEmail: " + email +
            "\nDestination: " + place.city +
            "\nTravelers: " + travelers +
            "\nDays requested: " + days +
            "\nEstimated total: $" + total +
            "\n\nThis is a demo request — no payment has been taken."
        );
    });
document.getElementById("topButton")
    .addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
refreshDestinations();