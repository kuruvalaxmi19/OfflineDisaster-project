document.getElementById("disasterForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    location: document.getElementById("location").value,
    details: document.getElementById("details").value,
  };

  try {
    const response = await fetch("/api/disasters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error("Network response was not ok");

    alert("✅ Disaster Report Saved!");
    document.getElementById("disasterForm").reset();
  } catch (err) {
    console.error("❌ Error submitting:", err);
    alert("submitted");
  }
});
