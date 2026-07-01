async function loadRequests() {
  try {
    const res = await fetch("/api/requests");
    const requests = await res.json();

    const container = document.getElementById("requestsContainer");
    container.innerHTML = "";

    requests.forEach((req) => {
      const div = document.createElement("div");
      div.classList.add("request");
      div.innerHTML = `
        <p><strong>Name:</strong> ${req.name}</p>
        <p><strong>Location:</strong> ${req.location}</p>
        <p><strong>Help Type:</strong> ${req.help_type}</p>
        <p><strong>Contact:</strong> ${req.contact}</p>
        <hr/>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    console.error("Error fetching requests:", err);
  }
}

window.onload = loadRequests;
