// Registration Form

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const name = document.getElementById("name").value;

  alert(
    "🎉 Thank you " + name + "!\nYour registration has been submitted successfully."
  );

  form.reset();

});


// Navbar Background Change on Scroll

window.addEventListener("scroll", function(){

  const nav = document.querySelector("nav");

  if(window.scrollY > 50){
    nav.style.background = "rgba(0,0,0,0.85)";
  }
  else{
    nav.style.background = "rgba(0,0,0,0.4)";
  }

});