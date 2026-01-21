const nameInput = document.getElementById("username");
const emailInput =document.getElementById("email");
const loginBtn = document.getElementById("login");
nameInput.addEventListener("Input", function(){});
emailInput.addEventListener("Input", function(){});
loginBtn.addEventListener("click", function(){
    console.log(emailInput.value);
    console.log(nameInput.value);
});
