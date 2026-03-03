const API_URL = "http://localhost:8080/aircraft";

function loadAircraft() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("aircraftTable");
            table.innerHTML = "";
            data.forEach(a => {
                table.innerHTML += `
                    <tr>
                        <td>${a.id}</td>
                        <td>${a.model}</td>
                        <td>${a.capacity}</td>
                        <td>${a.status}</td>
                    </tr>
                `;
            });
        });
}

function addAircraft() {
    const aircraft = {
        model: document.getElementById("model").value,
        capacity: document.getElementById("capacity").value,
        status: document.getElementById("status").value
    };

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aircraft)
    })
    .then(() => {
        alert("Aircraft Added Successfully");
        loadAircraft();
    });
}