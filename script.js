
// RECHERCHER UNE MAISON
function rechercherMaison() {

    const ville = document
        .getElementById("ville")
        .value.toLowerCase().trim();

    const prix = document
        .getElementById("prix")
        .value;

    const maisons = document.querySelectorAll(".maison-card");

    let resultat = 0;

    maisons.forEach(maison => {

        const villeMaison = maison.dataset.ville;
        const prixMaison = Number(maison.dataset.prix);

        const villeOK =
            ville === "" || villeMaison.includes(ville);

        const prixOK =
            prix === "" || prixMaison <= Number(prix);

        if (villeOK && prixOK) {
            maison.style.display = "block";
            resultat++;
        } else {
            maison.style.display = "none";
        }

    });

    document.getElementById("aucunResultat")
        .style.display = resultat === 0 ? "block" : "none";
}

// AFFICHER LES DETAILS
function voirDetails(titre, ville, prix, chambres, description) {

    document.getElementById("modalTitre").textContent = titre;

    document.getElementById("modalVille").textContent =
        "📍 " + ville;

    document.getElementById("modalPrix").textContent = prix;

    document.getElementById("modalChambres").textContent =
        chambres;

    document.getElementById("modalDescription").textContent =
        description;

    document.getElementById("modal").style.display = "flex";
}

// FERMER LA FENETRE
function fermerModal() {
    document.getElementById("modal").style.display = "none";
}

// FERMER EN CLIQUANT A L'EXTERIEUR
window.addEventListener("click", function(event) {

    const modal = document.getElementById("modal");

    if (event.target === modal) {
        fermerModal();
    }

});

// FORMULAIRE DE CONTACT
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("message").textContent =
            "Merci ! Votre message a été pris en compte.";

        this.reset();

    });
