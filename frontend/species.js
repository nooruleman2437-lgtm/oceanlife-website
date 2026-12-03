
// ========================================
// AQUARIA - UNDERWATER SPECIES DATABASE
// Species Gallery, Search, Filters and Modal
// ========================================

// Species-specific photographs from Wikimedia Commons.
// Check each original file page for attribution and licensing.

const species = [
    {
        id: 1,
        name: "Blue Whale",
        scientific: "Balaenoptera musculus",
        category: "Mammal",
        habitat: "Open oceans around the world",
        diet: "Krill",
        size: "Up to approximately 30 metres",
        lifespan: "Around 80–90 years",
        status: "Endangered",
        image: "https://suchscience.net/wp-content/uploads/2024/09/v2-iocon-ugcjz.jpg",
        photoPage: "https://commons.wikimedia.org/wiki/File:BLUE_WHALE.jpg",
        description: "The blue whale is the largest animal known to have ever lived on Earth. It is a marine mammal that breathes air through two blowholes and feeds mainly on tiny shrimp-like animals called krill.",
        fact: "A blue whale's heart can weigh hundreds of kilograms."
    },

    {
        id: 2,
        name: "Green Sea Turtle",
        scientific: "Chelonia mydas",
        category: "Reptile",
        habitat: "Tropical and subtropical oceans",
        diet: "Seagrass and algae as adults",
        size: "Up to approximately 1.5 metres",
        lifespan: "Several decades",
        status: "Endangered",
        image: "https://tse1.mm.bing.net/th/id/OIP.kc9KIgVz0jeNNA2BnG-xHgHaEE?r=0&pid=Api&h=220&P=0",
        photoPage: "https://commons.wikimedia.org/wiki/File:Green-sea-turtle.jpg",
        description: "Green sea turtles are marine reptiles with streamlined shells and powerful flippers. They travel long distances between feeding grounds and nesting beaches.",
        fact: "Female green sea turtles return to beaches to lay their eggs."
    },

    {
        id: 3,
        name: "Bottlenose Dolphin",
        scientific: "Tursiops truncatus",
        category: "Mammal",
        habitat: "Coastal waters and open oceans",
        diet: "Fish, squid and crustaceans",
        size: "Approximately 2–4 metres",
        lifespan: "Around 40–60 years",
        status: "Least Concern globally",
        image: "https://tse2.mm.bing.net/th/id/OIP.0Rsz6TgGkL0x3W6hDoQI-QHaEr?r=0&pid=Api&h=220&P=0",
        photoPage: "https://commons.wikimedia.org/wiki/File:Common_bottlenose_dolphin.jpg",
        description: "Bottlenose dolphins are intelligent marine mammals. They live in social groups and communicate using whistles, clicks and body movements. They also use echolocation to find prey.",
        fact: "Dolphins can recognize themselves in mirrors, a sign of advanced cognitive ability."
    },

    {
        id: 4,
        name: "Clownfish",
        scientific: "Amphiprion ocellaris",
        category: "Fish",
        habitat: "Tropical coral reefs",
        diet: "Small crustaceans, algae and plankton",
        size: "Usually around 7–11 centimetres",
        lifespan: "Around 6–10 years in the wild",
        status: "Least Concern",
        image: "https://tse2.mm.bing.net/th/id/OIP.cQ5SCSabFjE8B1k5hBgc_AHaE8?r=0&pid=Api&h=220&P=0",
        photoPage: "https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg",
        description: "Clownfish are small orange fish with distinctive white stripes. They live among sea anemones, which provide shelter and protection. Both animals benefit from their relationship.",
        fact: "Clownfish can change sex. The dominant male can become female if the female in its group dies."
    },

    {
        id: 5,
        name: "Common Octopus",
        scientific: "Octopus vulgaris",
        category: "Invertebrate",
        habitat: "Rocky seafloors, reefs and coastal waters",
        diet: "Crabs, shellfish and small fish",
        size: "Up to approximately 1 metre including arms",
        lifespan: "Usually 1–2 years",
        status: "Least Concern",
        image: "https://tse1.mm.bing.net/th/id/OIP.y0Ko00a69-L7jUYgOF-s7QHaE7?r=0&pid=Api&h=220&P=0",
        photoPage: "https://commons.wikimedia.org/wiki/File:Common_Octopus.jpg",
        description: "The common octopus is a soft-bodied marine animal with eight arms and a highly developed nervous system. It can change color and texture to camouflage itself.",
        fact: "An octopus has three hearts and blue blood."
    },

    {
        id: 6,
        name: "Jellyfish",
        scientific: "Scyphozoa",
        category: "Invertebrate",
        habitat: "Oceans around the world",
        diet: "Plankton and small marine animals",
        size: "Varies greatly between species",
        lifespan: "Varies by species",
        status: "Not assessed as one group",
        image: "https://caribbeancompass.com/wp-content/uploads/2023/03/Caribbean-Compass-Yachting-Magazine-January-2022-10.png",
        photoPage: "https://commons.wikimedia.org/wiki/File:A_Giant_Jellyfish.jpg",
        description: "Jellyfish are gelatinous marine animals with soft umbrella-shaped bodies and trailing tentacles. Many species have stinging cells that help them capture food and protect themselves.",
        fact: "Jellyfish have no brain, heart or bones."
    },

    {
        id: 7,
        name: "Whale Shark",
        scientific: "Rhincodon typus",
        category: "Fish",
        habitat: "Warm tropical and subtropical oceans",
        diet: "Plankton, fish eggs and small fish",
        size: "Can reach approximately 18 metres",
        lifespan: "Estimated at around 80–130 years",
        status: "Endangered",
        image:"https://i.natgeofe.com/k/15d5680f-a0b6-4a0b-b369-f258493a7362/OG_Whale-Shark_KIDS_0622_16x9.jpg",
        photoPage: "https://commons.wikimedia.org/wiki/File:Whale_Shark_(Rhincodon_typus).jpg",
        description: "The whale shark is the largest living fish in the world. Despite its enormous size, it is a gentle filter feeder that consumes tiny organisms by filtering seawater.",
        fact: "Each whale shark has a unique pattern of white spots."
    },

    {
        id: 8,
        name: "Seahorse",
        scientific: "Hippocampus",
        category: "Fish",
        habitat: "Seagrass beds, mangroves and coral reefs",
        diet: "Tiny crustaceans and small plankton",
        size: "Usually a few centimetres",
        lifespan: "Approximately 1–5 years",
        status: "Varies by species",
        image: "https://img.freepik.com/premium-photo/colorful-seahorse-swimming-gracefully-vibrant-coral-reef-aquarium-underwater_406939-31832.jpg",
        photoPage: "https://commons.wikimedia.org/wiki/File:Seahorse.jpg",
        description: "Seahorses are unusual fish that swim upright. They have curled tails that help them hold onto underwater plants and coral. They feed by sucking up tiny prey.",
        fact: "Male seahorses carry developing babies in a special brood pouch."
    }
];


// ========================================
// GET HTML ELEMENTS
// ========================================

const grid = document.getElementById("speciesGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("speciesModal");
const closeModalButton = document.getElementById("closeModal");

let selectedCategory = "All";


// ========================================
// DISPLAY SPECIES CARDS
// ========================================

function displaySpecies() {

    const searchText = searchInput.value.trim().toLowerCase();

    const filteredSpecies = species.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.scientific.toLowerCase().includes(searchText) ||
            item.habitat.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = "";

    noResults.hidden = filteredSpecies.length > 0;

    filteredSpecies.forEach(item => {

        const card = document.createElement("article");

        card.className = "species-card";

        card.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
                onerror="this.onerror=null; this.src='https://placehold.co/700x450/075b78/ffffff?text=Species+Photo+Unavailable';"
            >

            <div class="species-info">

                <span class="species-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <p class="scientific-name">
                    ${item.scientific}
                </p>

                <p>
                    ${item.description.substring(0, 105)}...
                </p>

                <button
                    class="details-btn"
                    data-id="${item.id}">
                    Discover More →
                </button>

            </div>
        `;

        grid.appendChild(card);
    });
}


// ========================================
// CATEGORY FILTERS
// ========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displaySpecies();

    });

});


// ========================================
// SEARCH FUNCTION
// ========================================

searchInput.addEventListener("input", () => {
    displaySpecies();
});


// ========================================
// OPEN SPECIES DETAIL MODAL
// ========================================

function openSpeciesModal(item) {

    document.getElementById("modalImage").src = item.image;

    document.getElementById("modalImage").alt = item.name;

    document.getElementById("modalCategory").textContent =
        item.category;

    document.getElementById("modalName").textContent =
        item.name;

    document.getElementById("modalScientific").textContent =
        item.scientific;

    document.getElementById("modalHabitat").textContent =
        item.habitat;

    document.getElementById("modalDiet").textContent =
        item.diet;

    document.getElementById("modalSize").textContent =
        item.size;

    document.getElementById("modalLifespan").textContent =
        item.lifespan;

    document.getElementById("modalStatus").textContent =
        item.status;

    document.getElementById("modalDescription").textContent =
        item.description;

    document.getElementById("modalFact").textContent =
        item.fact;

    modal.classList.add("show");

    document.body.classList.add("modal-open");
}


// ========================================
// CLICK DISCOVER MORE BUTTON
// ========================================

grid.addEventListener("click", event => {

    const button = event.target.closest(".details-btn");

    if (!button) return;

    const speciesId = Number(button.dataset.id);

    const selectedSpecies = species.find(
        item => item.id === speciesId
    );

    if (selectedSpecies) {
        openSpeciesModal(selectedSpecies);
    }

});


// ========================================
// CLOSE MODAL
// ========================================

function closeSpeciesModal() {

    modal.classList.remove("show");

    document.body.classList.remove("modal-open");
}

closeModalButton.addEventListener("click", closeSpeciesModal);


// Close modal when clicking outside the content

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeSpeciesModal();
    }

});


// Close modal using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeSpeciesModal();
    }

});


// ========================================
// INITIALIZE WEBSITE
// ========================================

displaySpecies();

console.log("AQUARIA Species Gallery Loaded Successfully!");
console.log("Total species:", species.length);
