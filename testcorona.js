// let compteur=0
// let reponse=prompt("reponds par oui ou par non")
// if(reponse=="oui"){
//     compteur=cpmpteur+1
// }
// alert("vous etes a "+compteur)
let compteur=0
let symtomes=["Est-ce que vous avez des fièvre","Est-ce que vous avez des vomissement","Est-ce que vous avez de la diarhée","Est-ce que vous avez des maux de téte","Est-ce que vous avez des toux"]
for(let i=0 ;i<symtomes.length ;i++){
let reponse=prompt(symtomes[i])
if(reponse=="oui"){
    compteur=compteur+20
}
}
 if(compteur<=40){
 alert("votre score est de "+compteur+" vous etes en bonne sante")

 }else if(compteur>40 && compteur<=60){
 alert("votre score est de " +compteur+" vous etes malade")

 }else{
 alert("votre score est de "+compteur+" vous devez rester en quarantaine")

 }
