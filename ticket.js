const TICKET_API = "http://localhost:8080/ticket";

function loadTickets() {
    fetch(TICKET_API)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("ticketTable");
            table.innerHTML = "";
            data.forEach(t => {
                table.innerHTML += `
                    <tr>
                        <td>${t.id}</td>
                        <td>${t.flightId}</td>
                        <td>${t.passengerName}</td>
                        <td>${t.seatNumber}</td>
                        <td>${t.price}</td>
                    </tr>
                `;
            });
        });
}

function addTicket() {
    const ticket = {
        flightId: document.getElementById("flightId").value,
        passengerName: document.getElementById("passengerName").value,
        seatNumber: document.getElementById("seatNumber").value,
        price: document.getElementById("price").value
    };

    fetch(TICKET_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket)
    }).then(() => {
        alert("Ticket Booked");
        loadTickets();
    });
}