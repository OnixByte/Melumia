// Paroles de test (en dur) : on les remplacera par le parsing LRC à l'étape suivante
const paroles = [                           //"tableau" de valeur non ré-affectable
    "Première ligne de test",
    "Deuxième ligne de test",
    "Troisième ligne de test",
    "Quatrième ligne de test",
    "Cinquième ligne de test"
];
 
const conteneur = document.querySelector("#paroles");   //constante "conteneur" (ne peut plus changer)   querySelector("#paroles"); ->  cherche "parole" dans le js (=id dans CSS = id="parole" html)
 
// Crée un <p> par ligne et l'ajoute dans la page
function afficherParoles(lignes) {
    conteneur.innerHTML = "";           //Vide le content du div pour éviter d'empiler les lignes
    lignes.forEach((texte, index) => {  //parcours le tableau comme un "for" en java
        const p = document.createElement("p"); //crée un nouveau <p> en mémoire
        p.className = "ligne";     //Donne la ligne du CSS à appliquer
        p.dataset.index = index;   //Ajoute un <P> au attribut (+ facile pour retrouver la ligne active)
        p.textContent = texte;     //met le texte dans le paragraphe
        conteneur.appendChild(p);  //accroche le <p> dans le <div>, affichage 
    });
}
 
afficherParoles(paroles); //Appel a la fonction
// Étape A : parser UNE ligne LRC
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

console.log(parserLigne("[00:12.50]Première ligne"));