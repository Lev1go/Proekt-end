const openbtn = document.getElementById("openbtn");
const closebtn = document.getElementById("closebtn");
const modal = document.getElementById("modal");

openbtn.addEventListener("click", () => {
    modal.style.display = "block";
})

closebtn.addEventListener("click", () => {
    modal.style.display = "none";
})  

const openbtn1 = document.getElementById("openbtn1");
const closebtn1 = document.getElementById("closebtn1");
const modal1 = document.getElementById("modal1");

openbtn1.addEventListener("click", () => {
    modal1.style.display = "block";
})

closebtn1.addEventListener("click", () => {
    modal1.style.display = "none";
}) 