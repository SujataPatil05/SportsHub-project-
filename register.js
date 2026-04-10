document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

 const data = {
  clubName: document.getElementById("clubName").value,
  sportType: document.getElementById("sportType").value,
  location: document.getElementById("location").value
};

  await fetch("http://localhost:5000/create-club", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  alert("Club Registered Successfully!");
});