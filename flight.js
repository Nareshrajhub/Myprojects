const FLIGHT_API = "http://localhost:8080/flight";

function loadFlights() {
    fetch(FLIGHT_API)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("flightTable");
            table.innerHTML = "";
            data.forEach(f => {
                table.innerHTML += `
                    <tr>
                        <td>${f.id}</td>
                        <td>${f.aircraftId}</td>
                        <td>${f.pilotId}</td>
                        <td>${f.departure}</td>
                        <td>${f.destination}</td>
                    </tr>
                `;
            });
        });
}

function addFlight() {
    const flight = {
        aircraftId: document.getElementById("aircraftId").value,
        pilotId: document.getElementById("pilotId").value,
        departure: document.getElementById("departure").value,
        destination: document.getElementById("destination").value,
        departureTime: document.getElementById("departureTime").value,
        arrivalTime: document.getElementById("arrivalTime").value
    };

    fetch(FLIGHT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(flight)
    }).then(() => {
        alert("Flight Added");
        loadFlights();
    });
}