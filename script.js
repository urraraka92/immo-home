
"use strict";

/* =====================================
   1. LISTE DES BIENS IMMOBILIERS
===================================== */

const maisons = [
    {
        id: 1,
        titre: "Maison moderne",
        ville: "Paris",
        prix: 250000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600596542815-ffad4c1539a9",
        description: "Belle maison moderne avec un grand séjour, une cuisine équipée et un jardin."
    },
    {
        id: 2,
        titre: "Villa de luxe",
        ville: "Marseille",
        prix: 750000,
        type: "Villa",
        chambres: 5,
        image: "photo-1613490493576-7fde63acd811",
        description: "Villa de luxe avec piscine, terrasse et vue dégagée."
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
        description: "Immeuble résidentiel avec plusieurs logements."
    },
    {
        id: 5,
        titre: "Maison familiale",
        ville: "Lille",
        prix: 210000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600566753086-00f18fb6b3ea",
        description: "Maison familiale avec plusieurs chambres et un espace extérieur."
    },
    {
        id: 6,
        titre: "Duplex contemporain",
        ville: "Nice",
        prix: 420000,
        type: "Duplex",
        chambres: 3,
        image: "photo-1600210492486-724fe5c67fb0",
        description: "Duplex contemporain avec de beaux volumes et une belle luminosité."
    },
    {
        id: 7,
        titre: "Studio moderne",
        ville: "Paris",
        prix: 125000,
        type: "Studio",
        chambres: 1,
        image: "photo-1600607687920-4e2a09cf159d",
        description: "Studio moderne et fonctionnel, idéal pour un premier logement."
    },
    {
        id: 8,
        titre: "Grande villa familiale",
        ville: "Toulouse",
        prix: 580000,
        type: "Villa",
        chambres: 6,
        image: "photo-1600585154340-be6161a56a0c",
        description: "Grande villa avec jardin, terrasse et espaces de vie spacieux."
    },
    {
        id: 9,
        titre: "Appartement standing",
        ville: "Nantes",
        prix: 195000,
        type: "Appartement",
        chambres: 3,
        image: "photo-1600566753190-17f0baa2a6c3",
        description: "Appartement confortable avec une décoration contemporaine."
    },
    {
        id: 10,
        titre: "Immeuble de rapport",
        ville: "Lyon",
        prix: 850000,
        type: "Immeuble",
        chambres: 10,
        image: "photo-1460317442991-0ec209397118",
        description: "Immeuble composé de plusieurs logements."
    },
    {
        id: 11,
        titre: "Maison avec jardin",
        ville: "Montpellier",
        prix: 320000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600047509807-ba8f99d2cdde",
        description: "Maison agréable avec un jardin et une terrasse."
    },
    {
        id: 12,
        titre: "Duplex de prestige",
        ville: "Bordeaux",
        prix: 390000,
        type: "Duplex",
        chambres: 3,
        image: "photo-1600607687644-c7171b42498f",
        description: "Duplex élégant avec un intérieur spacieux."
    },
    {
        id: 13,
        titre: "Villa avec piscine",
        ville: "Cannes",
        prix: 890000,
        type: "Villa",
        chambres: 5,
        image: "photo-1613977257363-707ba9348227",
        description: "Villa avec piscine et espaces extérieurs aménagés."
    },
    {
        id: 14,
        titre: "Appartement familial",
        ville: "Strasbourg",
        prix: 275000,
        type: "Appartement",
        chambres: 4,
        image: "photo-1600607687939-ce8a6c25118c",
        description: "Appartement familial avec plusieurs chambres."
    },
    {
        id: 15,
        titre: "Maison traditionnelle",
        ville: "Rennes",
        prix: 185000,
        type: "Maison",
        chambres: 3,
        image: "photo-1600566752355-35792bedcfea",
        description: "Maison traditionnelle avec un intérieur chaleureux."
    },
    {
        id: 16,
        titre: "Studio élégant",
        ville: "Nice",
        prix: 145000,
        type: "Studio",
        chambres: 1,
        image: "photo-1600210491892-03d54c0aaf87",
        description: "Studio élégant et bien agencé."
    },
    {
        id: 17,
        titre: "Immeuble moderne",
        ville: "Paris",
        prix: 1200000,
        type: "Immeuble",
        chambres: 15,
        image: "photo-1487958449943-2429e8be8625",
        description: "Immeuble moderne avec plusieurs espaces résidentiels."
    },
    {
        id: 18,
        titre: "Maison contemporaine",
        ville: "Dijon",
        prix: 295000,
        type: "Maison",
        chambres: 4,
        image: "photo-1600047509358-9dc75507daeb",
        description: "Maison contemporaine avec un séjour spacieux et lumineux."
    }
];


/* =====================================
   2. AFFICHER LES BIENS
===================================== */

const maisonContainer = document.getElementById("maisonContainer");
const nombreResultats = document.getElementById("nombreResultats");
const aucunResultat = document.getElementById("aucunResultat");

function afficherMaisons(liste) {

    maisonContainer.innerHTML = "";

    nombreResultats.textContent =
        liste.length + (liste.length > 1
            ? " biens immobiliers trouvés"
            : " bien immobilier trouvé");

    aucunResultat.hidden = liste.length !== 0;

    liste.forEach(maison => {

        const carte = document.createElement("article");
        carte.className = "maison-card";

        const image = document.createElement("img");
        image.src =
            `https://images.unsplash.com/${maison.image}?auto=format&fit=crop&w=800&q=80`;
        image.alt = maison.titre;
        image.loading = "lazy";

        image.onerror = function () {
            this.src = "https://placehold.co/800x500?text=Photo+indisponible";
        };

        const contenu = document.createElement("div");
        contenu.className = "maison-card-content";

        const type = document.createElement("span");
        type.className = "property-type";
        type.textContent = maison.type;

        const titre = document.createElement("h3");
        titre.textContent = maison.titre;

        const ville = document.createElement("p");
        ville.className = "ville";
        ville.textContent = "📍 " + maison.ville;

        const infos = document.createElement("p");
        infos.className = "property-info";
        infos.textContent = "🛏️ " + maison.chambres + " chambres";

        const prix = document.createElement("p");
        prix.className = "prix";
        prix.textContent = maison.prix.toLocaleString("fr-FR") + " €";

        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = "details-btn";
        bouton.textContent = "Voir les détails";
        bouton.addEventListener("click", () => voirDetails(maison.id));

        contenu.append(type, titre, ville, infos, prix, bouton);
        carte.append(image, contenu);

        maisonContainer.appendChild(carte);
    });
}


/* =====================================
   3. RECHERCHE ET FILTRES
===================================== */

function rechercherMaison() {

    const villeRecherche =
        document.getElementById("ville").value.trim().toLowerCase();

    const prixMaximum =
        document.getElementById("prix").value;

    const typeRecherche =
        document.getElementById("type").value;

    const resultats = maisons.filter(maison => {

        const correspondVille =
            maison.ville.toLowerCase().includes(villeRecherche);

        const correspondPrix =
            prixMaximum === "" || maison.prix <= Number(prixMaximum);

        const correspondType =
            typeRecherche === "" || maison.type === typeRecherche;

        return correspondVille && correspondPrix && correspondType;
    });

    afficherMaisons(resultats);
}

function reinitialiserRecherche() {

    document.getElementById("ville").value = "";
    document.getElementById("prix").value = "";
    document.getElementById("type").value = "";

    afficherMaisons(maisons);
}

document.getElementById("searchButton")
    .addEventListener("click", rechercherMaison);

document.getElementById("resetButton")
    .addEventListener("click", reinitialiserRecherche);

document.getElementById("ville")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            rechercherMaison();
        }
    });


/* =====================================
   4. FENETRE DETAILS DES BIENS
===================================== */

const modal = document.getElementById("modal");

function voirDetails(id) {

    const maison = maisons.find(item => item.id === id);

    if (!maison) return;

    document.getElementById("modalImage").src =
        `https://images.unsplash.com/${maison.image}?auto=format&fit=crop&w=1000&q=85`;

    document.getElementById("modalImage").alt = maison.titre;
    document.getElementById("modalType").textContent = maison.type;
    document.getElementById("modalTitre").textContent = maison.titre;
    document.getElementById("modalVille").textContent = "📍 " + maison.ville;

    document.getElementById("modalPrix").textContent =
        maison.prix.toLocaleString("fr-FR") + " €";

    document.getElementById("modalChambres").textContent =
        "🛏️ " + maison.chambres + " chambres";

    document.getElementById("modalDescription").textContent =
        maison.description;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("closeModal").focus();
}

function fermerModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal")
    .addEventListener("click", fermerModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        fermerModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        fermerModal();
    }
});


/* =====================================
   5. FORMULAIRE DE CONTACT
===================================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const message = document.getElementById("message");

    if (!nom) {
        message.textContent = "Veuillez saisir votre nom.";
        return;
    }

    message.textContent =
        "Merci " + nom + " ! Votre message a bien été préparé.";

    contactForm.reset();
});


/* =====================================
   6. SCANNER AVEC CAMERA
===================================== */

const camera = document.getElementById("camera");
const startCamera = document.getElementById("startCamera");
const stopCamera = document.getElementById("stopCamera");

const cameraMessage = document.getElementById("cameraMessage");
const decorationOverlay = document.getElementById("decorationOverlay");
const scanLine = document.getElementById("scanLine");

let cameraStream = null;


// Démarrer la caméra
async function demarrerCamera() {

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        cameraMessage.textContent =
            "La caméra nécessite une connexion HTTPS ou localhost.";

        return;
    }

    if (cameraStream) {
        return;
    }

    startCamera.disabled = true;
    cameraMessage.textContent = "Demande d'accès à la caméra...";

    try {

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: {
                    ideal: "environment"
                }
            },
            audio: false
        });

        camera.srcObject = cameraStream;

        await camera.play();

        decorationOverlay.classList.add("visible");
        scanLine.classList.add("active");

        cameraMessage.textContent =
            "Caméra activée : découvrez votre exemple de décoration.";

    } catch (error) {

        console.error("Erreur caméra :", error);

        cameraMessage.textContent =
            "Impossible d'activer la caméra. Vérifiez les autorisations.";

        cameraStream = null;

    } finally {

        startCamera.disabled = false;
    }
}


// Arrêter la caméra
function arreterCamera() {

    if (cameraStream) {

        cameraStream.getTracks().forEach(track => {
            track.stop();
        });

        cameraStream = null;
    }

    camera.srcObject = null;

    decorationOverlay.classList.remove("visible");
    scanLine.classList.remove("active");

    cameraMessage.textContent = "Caméra arrêtée.";

}

startCamera.addEventListener("click", demarrerCamera);
stopCamera.addEventListener("click", arreterCamera);


/* =====================================
   7. STYLES DE DECORATION
===================================== */

const styles = {

    moderne: {
        description:
            "Style moderne : décoration élégante, canapé contemporain et mobilier épuré.",
        sofa: "#b7a18b",
        cushion: "#eee2d3",
        table: "#76533c",
        carpet: "#d7c6ad",
        picture: "#d8c3a4",
        plant: "🌿"
    },

    scandinave: {
        description:
            "Style scandinave : couleurs claires, bois naturel et ambiance chaleureuse.",
        sofa: "#d6d0c4",
        cushion: "#ffffff",
        table: "#c59b6d",
        carpet: "#e8dfd1",
        picture: "#eee0c8",
        plant: "🪴"
    },

    luxe: {
        description:
            "Style luxe : décoration raffinée, mobilier élégant et couleurs profondes.",
        sofa: "#26364d",
        cushion: "#d9bd83",
        table: "#8c693c",
        carpet: "#b9a17c",
        picture: "#d9bd83",
        plant: "🌴"
    },

    nature: {
        description:
            "Style nature : matières naturelles, plantes vertes et tons doux.",
        sofa: "#82917b",
        cushion: "#e4ddc9",
        table: "#765b3e",
        carpet: "#c9bea5",
        picture: "#c6d0b9",
        plant: "🌱"
    }

};


// Appliquer un style
function appliquerStyle(styleName) {

    const style = styles[styleName];

    if (!style) return;

    document.querySelectorAll(".style-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.style === styleName
        );

    });

    document.querySelector(".virtual-sofa").style.background =
        style.sofa;

    document.querySelectorAll(".virtual-cushion").forEach(cushion => {
        cushion.style.background = style.cushion;
    });

    document.querySelector(".virtual-table").style.background =
        style.table;

    document.querySelector(".virtual-table").style.boxShadow =
        `0 8px 10px #0005`;

    document.querySelector(".virtual-rug").style.background =
        style.carpet;

    document.querySelector(".virtual-picture").style.background =
        style.picture;

    document.querySelectorAll(".virtual-plant").forEach(plant => {
        plant.textContent = style.plant;
    });

    document.getElementById("styleDescription").textContent =
        style.description;
}


// Écouter les boutons de styles
document.querySelectorAll(".style-btn").forEach(button => {

    button.addEventListener("click", () => {
        appliquerStyle(button.dataset.style);
    });

});


/* =====================================
   8. INITIALISATION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    afficherMaisons(maisons);

    appliquerStyle("moderne");

});


// Libérer la caméra quand on quitte la page
window.addEventListener("pagehide", arreterCamera);
