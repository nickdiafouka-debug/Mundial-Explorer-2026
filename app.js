const mondialData = {
    "mexique": { nom: "Mexique", groupe: "A", fete: "16 Septembre", monument: "L'Ange de l'Indépendance", villes: ["Mexico", "Guadalajara", "Monterrey"] },
    "afrique_du_sud": { nom: "Afrique du Sud", groupe: "A", fete: "27 Avril", monument: "La Montagne de la Table", villes: ["Mexico", "Guadalajara", "Monterrey"] },
    "coree_du_sud": { nom: "Corée du Sud", groupe: "A", fete: "15 Août", monument: "Le Palais de Gyeongbokgung", villes: ["Mexico", "Monterrey"] },
    "tchequie": { nom: "Tchéquie", groupe: "A", fete: "28 Octobre", monument: "Le Pont Charles à Prague", villes: ["Mexico", "Monterrey"] },
    "canada": { nom: "Canada", groupe: "B", fete: "1er Juillet", monument: "La Tour CN", villes: ["Toronto", "Vancouver"] },
    "bosnie": { nom: "Bosnie-Herzégovine", groupe: "B", fete: "1er Mars", monument: "Le Vieux Pont de Mostar", villes: ["Toronto", "Vancouver"] },
    "qatar": { nom: "Qatar", groupe: "B", fete: "18 Décembre", monument: "La Tour Aspire", villes: ["Toronto", "Vancouver"] },
    "suisse": { nom: "Suisse", groupe: "B", fete: "1er Août", monument: "Le Cervin", villes: ["Toronto", "Vancouver"] },
    "bresil": { nom: "Brésil", groupe: "C", fete: "7 Septembre", monument: "Le Christ Rédempteur", villes: ["Miami", "New York", "Boston"] },
    "maroc": { nom: "Maroc", groupe: "C", fete: "18 Novembre", monument: "La Mosquée Hassan II", villes: ["Toronto", "New York", "Miami"] },
    "paraguay": { nom: "Paraguay", groupe: "C", fete: "14 Mai", monument: "Le Panthéon des Héros", villes: ["Los Angeles", "Miami"] },
    "australie": { nom: "Australie", groupe: "C", fete: "26 Janvier", monument: "L'Opéra de Sydney", villes: ["Los Angeles", "Miami"] },
    "etats_unis": { nom: "États-Unis", groupe: "D", fete: "4 Juillet", monument: "La Statue de la Liberté", villes: ["Los Angeles", "Seattle", "San Francisco"] },
    "france": { nom: "France", groupe: "I", fete: "14 Juillet", monument: "La Tour Eiffel", villes: ["New York", "Boston", "Miami"] },
    "senegal": { nom: "Sénégal", groupe: "I", fete: "4 Avril", monument: "Le Monument de la Renaissance Africaine", villes: ["New York", "Boston", "Miami"] },
    "argentine": { nom: "Argentine", groupe: "J", fete: "9 Juillet", monument: "L'Obélisque de Buenos Aires", villes: ["Dallas", "Houston", "Miami"] },
    "algerie": { nom: "Algérie", groupe: "J", fete: "5 Juillet", monument: "Le Mémorial du Martyr", villes: ["Dallas", "Houston"] },
    "jordan": { nom: "Jordanie", groupe: "J", fete: "25 Mai", monument: "La Cité de Pétra", villes: ["Dallas", "Houston"] },
    "autriche": { nom: "Autriche", groupe: "J", fete: "26 Octobre", monument: "Le Château de Schönbrunn", villes: ["Dallas", "Houston"] },
    "portugal": { nom: "Portugal", groupe: "K", fete: "10 Juin", monument: "La Tour de Belém", villes: ["Houston", "Dallas", "Atlanta"] }
};

document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("teamSelect");
    const card = document.getElementById("resultCard");

    Object.keys(mondialData).sort().forEach(key => {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = mondialData[key].nom;
        select.appendChild(option);
    });

    select.addEventListener("change", (e) => {
        const key = e.target.value;
        if (!key) {
            card.style.display = "none";
            return;
        }

        const equipe = mondialData[key];
        let timelineHtml = "";
        equipe.villes.forEach((ville, index) => {
            timelineHtml += `
                <div class="timeline-item">
                    <div class="city-name">${ville}</div>
                    <div class="city-details">Étape ${index + 1} — Match de Poule Officiel</div>
                </div>
            `;
        });

        card.innerHTML = `
            <div class="meta-grid">
                <div class="meta-item">
                    <h4>Groupe Affiche</h4>
                    <p>Groupe ${equipe.groupe}</p>
                </div>
                <div class="meta-item">
                    <h4>Fête Nationale</h4>
                    <p>${equipe.fete}</p>
                </div>
            </div>
            <p><strong>Patrimoine Associé :</strong> ${equipe.monument}</p>
            <h3 style="margin-top:20px; font-size:1.1em; color:#1B365D;">✈️ Arborescence des Déplacements :</h3>
            <div class="timeline">${timelineHtml}</div>
            <div class="affiliation-box">
                🎒 <strong>Besoin de loger vos clients ou supporters ?</strong> Plus de 10 000 fans planifient actuellement leur séjour pour suivre l'équipe : <strong>${equipe.nom}</strong>.
                <a href="https://www.booking.com/index.html?aid=VOTRE_ID_AFFILIE" target="_blank" class="btn-booking">Voir les hôtels disponibles à ${equipe.villes[0]} 🏨</a>
            </div>
        `;
        card.style.display = "block";
    });
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker opérationnel !'))
            .catch(err => console.log('Erreur d'activation réseau'));
    });
}
