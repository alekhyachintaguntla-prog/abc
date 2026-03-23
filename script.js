let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

function bookAppointment() {
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let doctorData = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (age === "") {
        alert("Please enter your age");
        return;
    }

    if (mobile === "") {
        alert("Please enter your mobile number");
        return;
    }

    if (!/^\d{10}$/.test(mobile)) {
        alert("Enter valid 10-digit mobile number");
        return;
    }

    if (doctorData === "") {
        alert("Please select a doctor");
        return;
    }

    if (date === "") {
        alert("Please select a date");
        return;
    }

    let [doctor, specialization] = doctorData.split(" - ");

    let doctorCount = appointments.filter(a =>
        a.doctor === doctor && a.date === date
    ).length;

    if (doctorCount >= 15) {
        alert("No vacancies! Doctor is fully booked.");
        return;
    }

    let userCount = appointments.filter(a =>
        a.name === name && a.date === date
    ).length;

    if (userCount >= 2) {
        alert("Max 2 bookings per day!");
        return;
    }

    appointments.push({ name, age, mobile, doctor, specialization, date });
    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert(`Appointment booked with ${doctor} (${specialization})`);

    document.getElementById("form").reset();
}