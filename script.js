// Use localStorage to save shipments persistently in browser
document.addEventListener("DOMContentLoaded", () => {

    // Initialize shipments from localStorage or default
    let shipments = JSON.parse(localStorage.getItem("shipments")) || {
        "12345": { sender: "Mac-Anthony", recipient: "Samuel", address: "123 Street", status: "Processing" },
        "67890": { sender: "Samuel", recipient: "Mary", address: "456 Avenue", status: "In Transit" },
        "25347": {sender: "Mary", recipient: "Mac-Anthony", address:"678 Drive blv", status: "Delivered"},
        "04199": {sender: "Emmanuel", recipient: "threadway", address:"419 Crescent", status: "Seized"},
        "76543": {sender: "Wike", recipient: "Tinubu", address:"911 Chop Our Money", status: "Danger"}
    };

    // TRACKING PAGE LOGIC
    const trackForm = document.querySelector("form");
    const statusDisplay = document.getElementById("status");

    if (trackForm && statusDisplay) {
        trackForm.addEventListener("submit", e => {
            e.preventDefault();
            const trackingID = document.getElementById("shipment_id").value.trim();
            if (shipments[trackingID]) {
                const ship = shipments[trackingID];
                statusDisplay.textContent = `Status: ${ship.status} (From: ${ship.sender} To: ${ship.recipient})`;
                statusDisplay.style.color = "green";
            } else {
                statusDisplay.textContent = "Tracking ID not found.";
                statusDisplay.style.color = "red";
            }
        });
    }

    // ADMIN PAGE LOGIC
    const shipmentForm = document.getElementById("shipmentForm");
    const shipmentTable = document.getElementById("shipmentTable");

    if (shipmentForm && shipmentTable) {
        function renderShipments() {
            shipmentTable.innerHTML = "";
            for (let id in shipments) {
                const s = shipments[id];
                const row = `<tr>
                    <td>${id}</td>
                    <td>${s.sender}</td>
                    <td>${s.recipient}</td>
                    <td>${s.address}</td>
                    <td>${s.status}</td>
                </tr>`;
                shipmentTable.innerHTML += row;
            }
        }

        renderShipments();

        shipmentForm.addEventListener("submit", e => {
            e.preventDefault();
            const id = document.getElementById("trackingId").value.trim();
            const sender = document.getElementById("sender").value.trim();
            const recipient = document.getElementById("recipient").value.trim();
            const address = document.getElementById("address").value.trim();
            const status = document.getElementById("status").value;

            shipments[id] = { sender, recipient, address, status };
            localStorage.setItem("shipments", JSON.stringify(shipments));
            renderShipments();
            shipmentForm.reset();
            alert("Shipment added successfully!");
        });
    }
});
