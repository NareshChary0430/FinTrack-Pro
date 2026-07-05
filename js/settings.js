const currentUser = JSON.parse(
localStorage.getItem("currentUser")
);

if(!currentUser){

window.location.href="index.html";

}

const darkMode=document.getElementById("darkMode");

const currency=document.getElementById("currency");

const profileName=document.getElementById("profileName");

profileName.value=currentUser.name;


// Load Settings

const settings=
JSON.parse(localStorage.getItem("settings"))||{};

if(settings.darkMode){

darkMode.checked=true;

document.body.classList.add("dark");

}

if(settings.currency){

currency.value=settings.currency;

}


// Save Profile

document.getElementById("saveProfile")

.addEventListener("click",function(){

currentUser.name=profileName.value;

localStorage.setItem(

"currentUser",

JSON.stringify(currentUser)

);

let users=
JSON.parse(localStorage.getItem("users"));

users=users.map(user=>{

if(user.id===currentUser.id){

user.name=currentUser.name;

}

return user;

});

localStorage.setItem(

"users",

JSON.stringify(users)

);

alert("Profile Updated");

});


// Dark Mode

darkMode.addEventListener("change",function(){

if(this.checked){

document.body.classList.add("dark");

}else{

document.body.classList.remove("dark");

}

const settings=
JSON.parse(localStorage.getItem("settings"))||{};

settings.darkMode=this.checked;

settings.currency=currency.value;

localStorage.setItem(

"settings",

JSON.stringify(settings)

);

});


// Currency

currency.addEventListener("change",function(){

const settings=
JSON.parse(localStorage.getItem("settings"))||{};

settings.currency=this.value;

settings.darkMode=darkMode.checked;

localStorage.setItem(

"settings",

JSON.stringify(settings)

);

});


// Reset Transactions

document.getElementById("resetData")

.addEventListener("click",function(){

if(confirm("Delete all transactions?")){

let transactions=
JSON.parse(localStorage.getItem("transactions"))||[];

transactions=transactions.filter(

t=>t.userId!==currentUser.id

);

localStorage.setItem(

"transactions",

JSON.stringify(transactions)

);

alert("Transactions Deleted");

}

});


// Logout

document.getElementById("logout")

.addEventListener("click",function(){

localStorage.removeItem("currentUser");

window.location.href="index.html";

});