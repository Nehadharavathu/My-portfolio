function saveData(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let userData = {
        name: name,
        email: email,
        message: message
    };

    localStorage.setItem("contactInfo", JSON.stringify(userData));

    alert("Message Saved Successfully!");
}
let visits = sessionStorage.getItem("visits");

if (visits === null) {
    visits = 1;
} else {
    visits = Number(visits) + 1;
}

sessionStorage.setItem("visits", visits);

document.getElementById("visitCount").innerHTML =
    "Session Visits: " + visits;