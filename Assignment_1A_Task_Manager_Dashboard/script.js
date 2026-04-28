let total = 12;
let pending = 5;

function addTask() {
    total++;
    pending++;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("pendingTasks").innerText = pending;

    const table = document.getElementById("taskTable");
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>New task ${total}</td>
        <td>Atharv</td>
        <td><span class="badge pending">Pending</span></td>
        <td>10 May 2026</td>
    `;
    table.appendChild(row);
}
