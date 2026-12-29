let nomin=document.querySelector("#nom");
let prenomin=document.querySelector("#prenom");
let mdpin=document.querySelector("#mdpa");
let emailin=document.querySelector("#email");
let btn =document.querySelector("#btn-creer");
let sexein=document.querySelector("#sexe");

btn.addEventListener("click",callback);
    function callback(){
   
     let nom=nomin.value;
     let prenom=prenomin.value;
     let mdp=mdpin.value;
     let email=emailin.value;
     let sexe=sexein.value;

if(nom==="" || prenom==="" || email==="" || mdp===""){
   let error=document.createElement("p"); 
  error.textContent="remplir tous les champs";
  let father=document.querySelector("#erreur");
  father.appendChild(error);
}else{

let user={
    nom:nom,
    prenom:prenom,
    email:email,
    mdp:mdp,
    sexe:sexe

};
window.location.href="index.html";
}
   
}
