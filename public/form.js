document.getElementById("disasterForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    location: document.getElementById("location").value,
    help_type: document.getElementById("need").value,   // "Need" field
    contact: document.getElementById("category").value, // "Category" field
  };

  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    if (result.success) {
      alert("Request submitted successfully!");
      document.getElementById("disasterForm").reset();
    } else {
      alert("Failed to submit request.");
    }
  } catch (err) {
    console.error("Error submitting:", err);
    alert("Error submitting request.");
  }
});
