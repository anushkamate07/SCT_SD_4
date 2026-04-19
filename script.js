let products = [];

function extractData() {
  const url = document.getElementById("url").value;

  if (!url) {
    alert("Enter URL first!");
    return;
  }

  document.getElementById("loader").classList.remove("hidden");

  // Simulated scraping (since browser can't scrape directly)
  setTimeout(() => {
    products = [
      { name: "iPhone 14", price: "$799", rating: "4.5⭐" },
      { name: "Samsung S23", price: "$699", rating: "4.3⭐" },
      { name: "OnePlus 11", price: "$649", rating: "4.4⭐" }
    ];

    displayData();
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("downloadBtn").classList.remove("hidden");

  }, 1500);
}

function displayData() {
  const tbody = document.querySelector("#table tbody");
  tbody.innerHTML = "";

  products.forEach(p => {
    let row = `
      <tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.rating}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function downloadCSV() {
  let csv = "Name,Price,Rating\n";

  products.forEach(p => {
    csv += `${p.name},${p.price},${p.rating}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "products.csv";
  link.click();
}