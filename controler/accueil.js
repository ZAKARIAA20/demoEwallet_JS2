// ILISI Wallet - page d'accueil
import { getOperation ,getusers} from "../model/data.js";
const user= JSON.parse(sessionStorage.getItem("usercurent"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire=document.querySelector("#titulaire"); 

let solde=document.querySelector("#solde");

let devise=document.querySelector("#devise-affichee");


//valider operation
let typrin=document.querySelector("#type-operation");
let monatntin=document.querySelector("#montant");
let libelin=document.querySelector("#libelle");
let btnoper=document.querySelector("#btn-valider");
//data saving 
let depot=document.querySelector("#total-depots");
let retrait=document.querySelector("#total-retraits");
let nbopr=document.querySelector("#nb-operations");
//Envoyer l'argent
let destin=document.querySelector("#destinataire");
let montantenvin=document.querySelector("#montant-virement");
let btnenv=document.querySelector("#btn-virement");
let etatvi=document.querySelector("#etat-virement");


let data=getOperation(user.id);
let depottotal=0;
let retraittotal=0;
let nbroprr=0;
data.forEach(o => {
    nbroprr=nbroprr+1;
    if(o.type=="Dépôt" ||o.type=="Virement reçu" ){
       depottotal=depottotal+o.montant;
        
    }else if(o.type=="Virement envoyé"||o.type=="Paiement" ||o.type=="Retrait" ){
       retraittotal=retraittotal+o.montant;
    }
    
    
});
//affichage
function afficher(){
depot.textContent=depottotal;
retrait.textContent=retraittotal;
nbopr.textContent=nbroprr;
titulaire.textContent=user.nom+ " " + user.prenom;
solde.textContent=user.solde;
devise.textContent=user.Devise;
}
afficher();
// data addition valider operation

btnoper.addEventListener("click",valideropr);
function valideropr(){
    let type=typrin.value;
    if(type=="depot"){
depottotal=depottotal+Number(monatntin.value);
user.solde=user.solde+Number(monatntin.value);
    }else {
        retraittotal=retraittotal+Number(monatntin.value);
user.solde=user.solde-Number(monatntin.value);
    }
    
    let libel=libelin.value;
    nbroprr=nbroprr+1;
   afficher();
}

let users=getusers();
console.log(users);

btnenv.addEventListener("click",envoyerargent);
function envoyerargent(){
    let emaildes=destin.value;
    let dest=users.find(u=>u.email==emaildes) 
    if(dest && user.solde>Number(montantenvin.value)){
     dest.solde=dest.solde+Number(montantenvin.value);
     user.solde=user.solde-Number(montantenvin.value);
       etatvi.textContent="FAIT AVEC SUCCE";
       etatvi.style.color="green";
    }else {
        etatvi.textContent="ERREUR";
        etatvi.style.color="red";
   
    }
    afficher();
}





   
  




let btndec=document.querySelector("#btn-deconnexion");

btndec.addEventListener("click",callback);
function callback(){
    sessionStorage.clear();
    window.location.href="../View/index.html";
}
    

