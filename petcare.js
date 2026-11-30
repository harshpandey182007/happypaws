// ===== 1. SERVICE SEARCH =====

document.getElementById("searchBtn").addEventListener("click", function () {

    // get the text typed by the user
    let search = document.getElementById("serviceSearch").value.toLowerCase().trim();

    // get all service cards
    let services = document.querySelectorAll(".service-card");

    let found = false;

    // check every card one by one
    services.forEach(function (service) {

        let name = service.innerText.toLowerCase();

        if (name.includes(search)) {
            service.style.display = "block";   // show the card
            found = true;
        } else {
            service.style.display = "none";    // hide the card
        }

    });

    // if nothing matched, tell the user and show all cards again
    if (!found) {
        alert("Sorry! Service not found.");
        services.forEach(function (service) {
            service.style.display = "block";
        });
    }

});

// Search when the Enter key is pressed
document.getElementById("serviceSearch").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        document.getElementById("searchBtn").click();
    }

});


// ===== 2. APPOINTMENT FORM =====

// do not allow past dates: set the minimum date to today
let today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);

document.getElementById("appointmentForm").addEventListener("submit", function (event) {

    // stop the page from reloading when the form is submitted
    event.preventDefault();

    // get the values typed by the user
    let ownerName = document.getElementById("ownerName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let petName = document.getElementById("petName").value.trim();
    let petType = document.getElementById("petType").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    // check that all important fields are filled
    if (ownerName === "" || phone === "" || email === "" || petName === "" ||
        petType === "" || service === "" || date === "" || time === "") {
        alert("Please fill in all the required fields.");
        return;   // stop here
    }

    // phone number must have at least 10 digits
    if (phone.length < 10) {
        alert("Please enter a valid phone number.");
        return;
    }

    // everything is correct: show a success alert
    alert(
        "Appointment Booked Successfully! 🐾\n\n" +
        "Owner: " + ownerName + "\n" +
        "Pet: " + petName + " (" + petType + ")\n" +
        "Service: " + service + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n\n" +
        "Thank you for choosing PawCare!"
    );

    // clear the form for the next booking
    document.getElementById("appointmentForm").reset();

});
