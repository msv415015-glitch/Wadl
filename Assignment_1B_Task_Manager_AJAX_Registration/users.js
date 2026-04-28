function showUsers() {
    const users = JSON.parse(localStorage.getItem("taskManagerUsers")) || [];
    const userList = document.getElementById("userList");
    userList.innerHTML = "";

    if (users.length === 0) {
        userList.innerHTML = "<tr><td colspan='3'>No users found</td></tr>";
        return;
    }

    users.forEach(function (user) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
        `;
        userList.appendChild(row);
    });
}

function clearUsers() {
    localStorage.removeItem("taskManagerUsers");
    showUsers();
}

showUsers();
