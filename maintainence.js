const MAINT_API = "http://localhost:8080/maintenance";

function loadMaintenance() {
    fetch(MAINT_API)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("maintenanceTable");
            table.innerHTML = "";
            data.forEach(m => {
                table.innerHTML += `
                    <tr>
                        <td>${m.id}</td>
                        <td>${m.aircraftId}</td>
                        <td>${m.maintenanceDate}</td>
                        <td>${m.status}</td>
                    </tr>
                `;
            });
        });
}

function addMaintenance() {
    const maintenance = {
        aircraftId: document.getElementById("aircraftId").value,
        maintenanceDate: document.getElementById("maintenanceDate").value,
        description: document.getElementById("description").value,
        status: document.getElementById("status").value
    };

    fetch(MAINT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(maintenance)
    }).then(() => {
        alert("Maintenance Added");
        loadMaintenance();
    });
}