
const oceanZones = [
    {
        name: "Sunlight Zone",
        depth: "0–200 metres",
        image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=700",
        description: "The upper ocean receives enough sunlight for photosynthesis. It supports many fish, turtles, dolphins and plankton."
    },
    {
        name: "Twilight Zone",
        depth: "200–1,000 metres",
        image: "https://images.unsplash.com/photo-1530053969600-caed2596d242?w=700",
        description: "Very little sunlight reaches this region. Some animals migrate upward at night to feed."
    },
    {
        name: "Midnight Zone",
        depth: "1,000–4,000 metres",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=700",
        description: "This region is permanently dark, cold and under enormous pressure. Many animals produce their own light."
    },
    {
        name: "Abyssal Zone",
        depth: "4,000–6,000 metres",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=700",
        description: "A deep-sea environment with near-freezing temperatures, high pressure and very little food."
    },
    {
        name: "Hadal Zone",
        depth: "6,000–11,000 metres",
        image: "https://images.unsplash.com/photo-1518467166778-b88f373ffec7?w=700",
        description: "The deepest ocean environments, mainly found in ocean trenches. Specially adapted organisms survive extreme pressure."
    }
];

const zonesGrid = document.getElementById("zonesGrid");

oceanZones.forEach(zone => {
    const card = document.createElement("article");

    card.className = "zone-card";

    card.innerHTML = `
        <img src="${zone.image}" alt="${zone.name}" loading="lazy">

        <div class="zone-info">
            <span class="depth-label">${zone.depth}</span>
            <h3>${zone.name}</h3>
            <p>${zone.description}</p>
        </div>
    `;

    zonesGrid.appendChild(card);
});