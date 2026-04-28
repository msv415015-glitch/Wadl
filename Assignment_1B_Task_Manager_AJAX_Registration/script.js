document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
    };

    let users = JSON.parse(localStorage.getItem("taskManagerUsers")) || [];
    users.push(user);
    localStorage.setItem("taskManagerUsers", JSON.stringify(users));

    const ajaxData = new XMLHttpRequest();
    ajaxData.open("POST", "local-storage-demo", true);
    ajaxData.setRequestHeader("Content-Type", "application/json");
    try {
        ajaxData.send(JSON.stringify(user));
    } catch (error) {
        console.log("AJAX demo request is simulated for local file running.");
    }

    document.getElementById("message").innerText = "Registration saved using AJAX style POST and local storage.";
    document.getElementById("registerForm").reset();
});
