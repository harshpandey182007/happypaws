

document.getElementById("searchBtn").addEventListener("click", function () {

    
    let search = document.getElementById("serviceSearch").value.toLowerCase().trim();

    
    let services = document.querySelectorAll(".service-card");

    let found = false;

    
    services.forEach(function (service) {

        let name = service.innerText.toLowerCase();

        if (name.includes(search)) {
            service.style.display = "block";   
            found = true;
        } else {
            service.style.display = "none";    
        }

    });

    
    if (!found) {
        alert("Sorry! Service not found.");
        services.forEach(function (service) {
            service.style.display = "block";
        });
    }

});


document.getElementById("serviceSearch").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        document.getElementById("searchBtn").click();
    }

});





let today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);

document.getElementById("appointmentForm").addEventListener("submit", function (event) {

    
    event.preventDefault();

    
    let ownerName = document.getElementById("ownerName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let petName = document.getElementById("petName").value.trim();
    let petType = document.getElementById("petType").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;


    if (ownerName === "" || phone === "" || email === "" || petName === "" ||
        petType === "" || service === "" || date === "" || time === "") {
        alert("Please fill in all the required fields.");
        return;   // stop here
    }

    
    if (phone.length < 10) {
        alert("Please enter a valid phone number.");
        return;
    }

    
    alert(
        "Appointment Booked Successfully! 🐾\n\n" +
        "Owner: " + ownerName + "\n" +
        "Pet: " + petName + " (" + petType + ")\n" +
        "Service: " + service + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n\n" +
        "Thank you for choosing PawCare!"
    );

    
    document.getElementById("appointmentForm").reset();

});
