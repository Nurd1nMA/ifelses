let button = document.getElementById("check");
let title = document.getElementById("title");
button.onclick = function () {
    let score = Number(prompt("Enter your score (0-100):"));
    let result;
    if (score >= 90) {
        result = "A+";
    } else if (score >= 80) {
        result = "A";
    } else if (score >= 70) {
         result = "B";
    } else if (score >= 60) {
        result = "C";
    } else if (score >= 50) {
        result = "D";
    } else {
        result = "F";
    }
    title.textContent = "Your grade: " + result; 

};