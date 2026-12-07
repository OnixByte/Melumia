// ============================================================
// Melumia V0 : paroles synchronisées avec la musique
// ============================================================
 
// --- 2. Récupérer les éléments de la page -------------------
const conteneur = document.querySelector("#paroles");   // le <div> des paroles
const lecteur = document.querySelector("#lecteur");     // le lecteur <audio>
 
// --- 3. Parser UNE ligne LRC --------------------------------
// "[00:12.50]Première ligne"  ->  { temps: 12.5, texte: "Première ligne" }
function parserLigne(ligne) {
    const resultat = ligne.match(/^\[(\d+):(\d+\.\d+)\](.*)$/);
    if (resultat === null) {
        return null; // la ligne n'est pas au bon format
    }
    const minutes = Number(resultat[1]);
    const secondes = Number(resultat[2]);
    const texte = resultat[3].trim();
    return { temps: minutes * 60 + secondes, texte: texte };
}
 
// --- 4. Parser un texte LRC entier --------------------------
function parserLRC(contenu) {
    return contenu
        .split(/\r?\n/)
        .map(parserLigne)
        .filter(ligne => ligne !== null);
}
 
// --- 5. Afficher les lignes dans la page --------------------
function afficherParoles(lignes) {
    conteneur.innerHTML = "";
    lignes.forEach((ligne, index) => {
        const p = document.createElement("p");
        p.className = "ligne";
        p.dataset.index = index;
        p.dataset.temps = ligne.temps;
        p.textContent = ligne.texte;
        conteneur.appendChild(p);
    });
}
 
// --- 6. Trouver quelle ligne est en cours -------------------
// Renvoie l'index de la dernière ligne dont le temps est déjà passé,
// ou -1 si la musique n'a pas encore atteint la première ligne.
function trouverLigneActive(tempsActuel) {
    let trouvee = -1;
    for (let i = 0; i < lignes.length; i++) {
        if (lignes[i].temps <= tempsActuel) {
            trouvee = i;     // cette ligne a déjà commencé, on continue de chercher
        } else {
            break;           // celle-ci n'a pas commencé : les suivantes non plus
        }
    }
    return trouvee;
}
 
// --- 7. Allumer la bonne ligne ------------------------------
let ligneActive = -1;   // "let" car cette variable va changer au fil de la musique
 
function mettreAJourLigneActive() {
    const index = trouverLigneActive(lecteur.currentTime);
    if (index === ligneActive) {
        return;
    }
    ligneActive = index;

    const toutesLesLignes = document.querySelectorAll(".ligne");
    toutesLesLignes.forEach((p, i) => {
        p.classList.toggle("active", i === index);
        p.style.setProperty("--distance", Math.abs(i - index));
    });

    if (index >= 0) {
        toutesLesLignes[index].scrollIntoView({ behavior: "smooth", block: "center" });
    }
}
 
// --- 8. Lancement -------------------------------------------
let lignes = [];   // globale : trouverLigneActive() la lit

async function chargerParoles() {
    const reponse = await fetch("parole.lrc");
    const texte = await reponse.text();
    lignes = parserLRC(texte);   // pas de "const" : on remplit la globale
    afficherParoles(lignes);
}

lecteur.addEventListener("timeupdate", mettreAJourLigneActive);

chargerParoles();