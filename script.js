// ============================================================
// Melumia V0 : affichage des paroles à partir d'un texte LRC
// ============================================================

// --- 1. Le faux fichier LRC (pour tester) -------------------
// Les backticks ` ` permettent d'écrire un texte sur plusieurs lignes.
const lrcDeTest = `[00:12.50]Première ligne
[00:17.80]Deuxième ligne
[00:23.00]Troisième ligne
[00:29.40]Quatrième ligne`;

// --- 2. Récupérer le <div id="paroles"> de la page ----------
const conteneur = document.querySelector("#paroles");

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
// Texte complet -> tableau d'objets { temps, texte }
function parserLRC(contenu) {
    return contenu
        .split(/\r?\n/)                      // coupe en lignes
        .map(parserLigne)                    // transforme chaque ligne en objet
        .filter(ligne => ligne !== null);    // retire les lignes invalides
}

// --- 5. Afficher les lignes dans la page --------------------
// Crée un <p> par ligne et l'ajoute dans le <div id="paroles">
function afficherParoles(lignes) {
    conteneur.innerHTML = "";                // vide le div pour éviter d'empiler les lignes
    lignes.forEach((ligne, index) => {       // parcourt le tableau, comme un "for" en Java
        const p = document.createElement("p");   // crée un <p> en mémoire
        p.className = "ligne";                   // lui donne la classe CSS "ligne"
        p.dataset.index = index;                 // ajoute data-index="0", "1"...
        p.dataset.temps = ligne.temps;           // ajoute data-temps="12.5"... (pour la synchro)
        p.textContent = ligne.texte;             // met le texte dans le paragraphe
        conteneur.appendChild(p);                // l'accroche dans le <div> : il s'affiche
    });
}

// --- 6. Lancement -------------------------------------------
// On parse le texte LRC, puis on affiche le résultat
afficherParoles(parserLRC(lrcDeTest));