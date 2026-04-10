// ✅ Get sport name from URL
function getSportFromPage() {
  const page = window.location.pathname.split("/").pop().replace(".html", "");
  return page.charAt(0).toUpperCase() + page.slice(1);
}

// ✅ Load clubs
async function loadClubs() {
  const sport = getSportFromPage();

  try {
    const res = await fetch(`http://localhost:5000/clubs/${sport}`);
    const clubs = await res.json();

    const container = document.getElementById("clubs");
    if (!container) return;

    container.innerHTML = "";

    if (clubs.length === 0) {
      container.innerHTML = "<p>No clubs available.</p>";
      return;
    }

    clubs.forEach(club => {
      console.log("Club Data:", club); // 🔥 DEBUG

      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${club.clubName}</h3>
        <p>Sport: ${club.sport}</p>
        <p>Captain: ${club.captain}</p>

        <button onclick="joinClub('${club.clubName}', '${club.sport}')">
          Join
        </button>
        <hr>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    console.log("Error loading clubs:", error);
  }
}


// ✅ Join club (FINAL FIXED)
async function joinClub(clubName, sport) {

  const userEmail = localStorage.getItem("userEmail");

  console.log("Sending:", userEmail, clubName, sport); // 🔥 DEBUG

  if (!userEmail) {
    alert("Please login first!");
    return;
  }

  if (!clubName || !sport) {
    alert("Missing club data!");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/join-club", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userEmail,
        clubName,
        sport
      })
    });

    const data = await res.text();
    alert(data);

  } catch (error) {
    alert("Error joining club");
  }
}


// ✅ Auto run
loadClubs();