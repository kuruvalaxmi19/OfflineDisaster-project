async function loadDisasters() {
  const response = await fetch("/api/disasters");
  const disasters = await response.json();

  const tableBody = document.getElementById("records");
  if (!tableBody) return;
  
  tableBody.innerHTML = "";

  disasters.forEach((d) => {
    const row = `<tr>
        <td>${d.id}</td>
        <td>${d.name}</td>
        <td>${d.location}</td>
        <td>${d.details}</td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

window.onload = loadDisasters;
