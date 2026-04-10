document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    try {
        const res = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.text();

        if (data === "Login successful") {

            // ✅ Store login + user
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userEmail", email);

            msg.style.color = "green";
            msg.innerText = "Login successful! Redirecting...";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } else {
            msg.style.color = "red";
            msg.innerText = data;
        }

    } catch (error) {
        msg.style.color = "red";
        msg.innerText = "Server error. Please try again.";
    }
});