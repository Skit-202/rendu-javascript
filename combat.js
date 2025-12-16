let perso1 = {
    nom: "Edrich Edoi",
    pv: "450",
    attaque: "38",
    precision: "1"
}

let perso2 = {
    nom: "Arche Daes",
    pv: "600",
    attaque: "44",
    precision: "0.5"
}

console.log("combattant 1 : "+perso1.nom+" et combattant 2 : "+perso2.nom);

let personnages = [perso1, perso2]

function attaquer(attaquant, defenseur) {
    function precision() {
       roll = Math.random()
    }
    
    
    if (precision.roll > 0.5) {
        defenseur.pv-attaquant.attaque
    }
}

attaquer()