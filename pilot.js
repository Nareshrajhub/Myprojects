const PILOT_API = "http://localhost:8080/pilot";

function loadPilots() {
    fetch(PILOT_API)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("pilotTable");
            table.innerHTML = "";
            data.forEach(p => {
                table.innerHTML += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.name}</td>
                        <td>${p.licenseNumber}</td>
                        <td>${p.experienceYears}</td>
                    </tr>
                `;
            });
        });
}

function addPilot() {
    const pilot = {
        name: document.getElementById("name").value,
        licenseNumber: document.getElementById("license").value,
        experienceYears: document.getElementById("experience").value
    };

    fetch(PILOT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pilot)
    }).then(() => {
        alert("Pilot Added");
        loadPilots();
    });
}