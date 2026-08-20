
const listeMots = ["Cachalot","Pétunia","Serviette"]

let motUtilisateur = prompt("Bonjour, veuillez saisir le mot suivant : " + listeMots[0],)

let scoreUtilisateur = 0
if (motUtilisateur ===listeMots[0]){
    scoreUtilisateur += 1
    console.log("Bravo, vous avez réussi")
    console.log("Votre score est de " + scoreUtilisateur)

}
else {
    console.log("Mince! Vous avez échoué") 
    console.log("Votre score est de " + scoreUtilisateur)
}

motUtilisateur = prompt("Bonjour, veuillez saisir le mot suivant : " + listeMots[1],)

if (motUtilisateur ===listeMots[1]){
    scoreUtilisateur += 1
    console.log("Bravo, vous avez réussi")
    console.log("Votre score est de " + scoreUtilisateur)

}
else {
    console.log("Mince! Vous avez échoué") 
    console.log("Votre score est de " + scoreUtilisateur)
}
motUtilisateur = prompt("Bonjour, veuillez saisir le mot suivant : " + listeMots[2],)

if (motUtilisateur ===listeMots[2]){
    scoreUtilisateur += 1
    console.log("Bravo, vous avez réussi")
    console.log("Votre score est de " + scoreUtilisateur)

}
else {
    console.log("Mince! Vous avez échoué") 
    console.log("Votre score est de " + scoreUtilisateur)
}