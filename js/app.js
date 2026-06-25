const form=document.getElementById("paymentForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

localStorage.setItem(
"name",
document.getElementById("name").value
);

localStorage.setItem(
"email",
document.getElementById("email").value
);

localStorage.setItem(
"utr",
document.getElementById("utr").value
);

window.location.href="success.html";

});

}

if(document.getElementById("showName")){

document.getElementById("showName").innerText=
localStorage.getItem("name");

document.getElementById("showEmail").innerText=
localStorage.getItem("email");

document.getElementById("showUTR").innerText=
localStorage.getItem("utr");

}