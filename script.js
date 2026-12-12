
// ============================================
// IMMOHOME - PLATEFORME IMMOBILIERE
// Catalogue et fonctionnalités
// ============================================


// ============================================
// 1. BASE DE DONNEES DES BIENS
// ============================================

const maisons = [

    {
        id: 1,
        titre: "Maison moderne",
        ville: "Paris",
        prix: 250000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600596542815-ffad4c1539a9",
        description: "Belle maison moderne avec jardin, terrasse et grand séjour."
    },

    {
        id: 2,
        titre: "Villa de luxe",
        ville: "Marseille",
        prix: 750000,
        type: "Villa",
        chambres: 5,
        image: "photo-1613490493576-7fde63acd811",
        description: "Magnifique villa avec piscine, jardin et terrasse."
    },

    {
        id: 3,
        titre: "Appartement lumineux",
        ville: "Lyon",
        prix: 180000,
        type: "Appartement",
        chambres: 2,
        image: "photo-1600607687939-ce8a6c25118c",
        description: "Appartement lumineux situé dans un quartier agréable."
    },

    {
        id: 4,
        titre: "Immeuble résidentiel",
        ville: "Bordeaux",
        prix: 950000,
        type: "Immeuble",
        chambres: 12,
        image: "photo-1486406146926-c627a92ad1ab",
        description: "Immeuble résidentiel composé de plusieurs logements."
    },

    {
        id: 5,
        titre: "Maison familiale",
        ville: "Lille",
        prix: 210000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600566753086-00f18fb6b3ea",
        description: "Maison familiale avec un grand séjour et jardin."
    },

    {
        id: 6,
        titre: "Duplex contemporain",
        ville: "Nice",
        prix: 420000,
        type: "Duplex",
        chambres: 3,
        image: "photo-1600210492486-724fe5c67fb0",
        description: "Duplex contemporain avec décoration élégante."
    },

    {
        id: 7,
        titre: "Studio moderne",
        ville: "Paris",
        prix: 125000,
        type: "Studio",
        chambres: 1,
        image: "photo-1600607687920-4e2a09cf159d",
        description: "Studio moderne avec espace de vie optimisé."
    },

    {
        id: 8,
        titre: "Grande villa familiale",
        ville: "Toulouse",
        prix: 580000,
        type: "Villa",
        chambres: 6,
        image: "photo-1600585154340-be6161a56a0c",
        description: "Grande villa avec piscine et jardin privatif."
    },

    {
        id: 9,
        titre: "Appartement standing",
        ville: "Nantes",
        prix: 195000,
        type: "Appartement",
        chambres: 3,
        image: "photo-1600566753190-17f0baa2a6c3",
        description: "Appartement de standing avec balcon."
    },

    {
        id: 10,
        titre: "Immeuble de rapport",
        ville: "Lyon",
        prix: 850000,
        type: "Immeuble",
        chambres: 10,
        image: "photo-1460317442991-0ec209397118",
        description: "Immeuble comprenant plusieurs logements."
    },

    {
        id: 11,
        titre: "Maison avec jardin",
        ville: "Montpellier",
        prix: 320000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600047509807-ba8f99d2cdde",
        description: "Maison agréable avec un grand jardin."
    },

    {
        id: 12,
        titre: "Duplex de prestige",
        ville: "Bordeaux",
        prix: 390000,
        type: "Duplex",
        chambres: 3,
        image: "photo-1600607687644-c7171b42498f",
        description: "Duplex spacieux avec une décoration moderne."
    },

    {
        id: 13,
        titre: "Villa avec piscine",
        ville: "Cannes",
        prix: 890000,
        type: "Villa",
        chambres: 5,
        image: "photo-1613977257363-707ba9348227",
        description: "Villa de prestige avec piscine et terrasse."
    },

    {
        id: 14,
        titre: "Appartement familial",
        ville: "Strasbourg",
        prix: 275000,
        type: "Appartement",
        chambres: 4,
        image: "photo-1600607687939-ce8a6c25118c",
        description: "Appartement familial proche des commerces."
    },

    {
        id: 15,
        titre: "Maison traditionnelle",
        ville: "Rennes",
        prix: 185000,
        type: "Maison",
        chambres: 3,
        image: "photo-1600566752355-35792bedcfea",
        description: "Maison traditionnelle dans un quartier calme."
    },

    {
        id: 16,
        titre: "Studio élégant",
        ville: "Nice",
        prix: 145000,
        type: "Studio",
        chambres: 1,
        image: "photo-1600210491892-03d54c0aaf87",
        description: "Studio élégant avec un espace optimisé."
    },

    {
        id: 17,
        titre: "Immeuble moderne",
        ville: "Paris",
        prix: 1200000,
        type: "Immeuble",
        chambres: 15,
        image: "photo-1487958449943-2429e8be8625",
        description: "Immeuble moderne composé de plusieurs logements."
    },

    {
        id: 18,
        titre: "Maison contemporaine",
        ville: "Dijon",
        prix: 295000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600047509358-9dc75507daeb",
        description: "Maison contemporaine avec terrasse."
    }

];


// ============================================
// 2. AFFICHER LES BIENS IMMOBILIERS
// ============================================

function afficherMaisons(liste) {

    const container = document.getElementById("maisonContainer");

    const aucunResultat = document.getElementById("aucunResultat");

    const nombreResultats = document.getElementById("nombreResultats");

    container.innerHTML = "";

    nombreResultats.textContent =
        liste.length + " bien(s) immobilier(s) trouvé(s)";

    aucunResultat.style.display =
        liste.length === 0 ? "block" : "none";


    liste.forEach(maison => {

        const carte = document.createElement("article");

        carte.className = "maison-card";

        const image = document.createElement("img");

        image.src =
            `https://images.unsplash.com/${maison.image}?w=800&auto=format&fit=crop`;

        image.alt = maison.titre;

        image.loading = "lazy";


        const contenu = document.createElement("div");

        contenu.className = "card-content";

        contenu.innerHTML = `

            <span class="type-badge">
                ${maison.type}
            </span>

            <h3 class="titre-maison"></h3>

            <p class="ville-maison"></p>

            <div class="details">

                <span>
                    🛏 ${maison.chambres} chambres
                </span>

                <span>
                    🏠 ${maison.type}
                </span>

            </div>

            <h4>
                ${maison.prix.toLocaleString("fr-FR")} €
            </h4>

            <button type="button" class="detail-button">
                Voir les détails
            </button>

        `;


        contenu.querySelector(".titre-maison").textContent =
            maison.titre;

        contenu.querySelector(".ville-maison").textContent =
            "📍 " + maison.ville + ", France";


        contenu.querySelector(".detail-button")
            .addEventListener("click", function() {

                voirDetails(maison.id);

            });


        carte.appendChild(image);

        carte.appendChild(contenu);

        container.appendChild(carte);

    });

}


// ============================================
// 3. RECHERCHER UN BIEN
// ============================================

function rechercherMaison() {

    const ville = document
        .getElementById("ville")
        .value
        .toLowerCase()
        .trim();

    const prix = document
        .getElementById("prix")
        .value;

    const type = document
        .getElementById("type")
        .value;


    const resultats = maisons.filter(maison => {

        const villeOK =
            ville === "" ||
            maison.ville.toLowerCase().includes(ville);

        const prixOK =
            prix === "" ||
            maison.prix <= Number(prix);

        const typeOK =
            type === "" ||
            maison.type === type;


        return villeOK && prixOK && typeOK;

    });


    afficherMaisons(resultats);

}


// ============================================
// 4. REINITIALISER LA RECHERCHE
// ============================================

function reinitialiserRecherche() {

    document.getElementById("ville").value = "";

    document.getElementById("prix").value = "";

    document.getElementById("type").value = "";

    afficherMaisons(maisons);

}


// ============================================
// 5. AFFICHER LES DETAILS D'UN BIEN
// ============================================

function voirDetails(id) {

    const maison = maisons.find(
        element => element.id === id
    );

    if (!maison) return;


    document.getElementById("modalTitre").textContent =
        maison.titre;

    document.getElementById("modalVille").textContent =
        "📍 " + maison.ville + ", France";

    document.getElementById("modalPrix").textContent =
        maison.prix.toLocaleString("fr-FR") + " €";

    document.getElementById("modalType").textContent =
        maison.type;

    document.getElementById("modalChambres").textContent =
        "🛏 " + maison.chambres + " chambres";

    document.getElementById("modalDescription").textContent =
        maison.description;

    document.getElementById("modalImage").src =
        `https://images.unsplash.com/${maison.image}?w=1000&auto=format&fit=crop`;

    document.getElementById("modal").style.display =
        "flex";

}


// ============================================
// 6. FERMER LA FENETRE DES DETAILS
// ============================================

function fermerModal() {

    document.getElementById("modal").style.display =
        "none";

}


// Fermer en cliquant à l'extérieur

window.addEventListener("click", function(event) {

    const modal = document.getElementById("modal");

    if (event.target === modal) {

        fermerModal();

    }

});


// Fermer avec la touche Echap

window.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        fermerModal();

    }

});


// ============================================
// 7. FORMULAIRE DE CONTACT
// ============================================

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();

        const message = document.getElementById("message");

        message.textContent =
            "Merci " + nom + " ! Votre message a bien été pris en compte.";

        message.style.color = "green";

        this.reset();

    });


// ============================================
// 8. RECHERCHE AVEC LA TOUCHE ENTREE
// ============================================

document.getElementById("ville")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            rechercherMaison();

        }

    });


// ============================================
// 9. INITIALISATION DU SITE
// ============================================

document.addEventListener("DOMContentLoaded", function() {

    afficherMaisons(maisons);

});
