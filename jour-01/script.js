const prix = [120, 85, 300, 45, 210];

//  le total des prix
 
let somme = 0;
for (let i = 0; i < prix.length; i++) {
    somme += prix[i];
}
console.log(somme);

 
 
//  le prix le plus élevé
 
 let prixEleve = prix[0];

 for (let i = 0; i < prix.length; i++) {
    if (prix[i] > prixEleve) {
        prixEleve = prix[i];
    }
 }
 console.log(prixEleve);
 
 
//  Combien de prix sont supérieurs à 100.

let prixSuperieurs = 0;

for (let i = 0; i < prix.length; i++) {
    if (prix[i] > 100) {
        prixSuperieurs += 1;           // ou  prixSuperieurs++;
    }
}
console.log(prixSuperieurs);
