let catalog = [
  { name: "Void Heart", rarity: 3 },
  { name: "Staff of Magnus", rarity: 1 },
  { name: "Wood Sword", rarity: 5 },
  { name: "Morokei", rarity: 5 },
  { name: "Light Dragon Shield", rarity: 4 },
  { name: "Full Health", rarity: 2 },
  { name: "Ebony Plate Armor", rarity: 5 },
  { name: "Tomato", rarity: 100 },
];

function renderCatalog(items) {
  const container = document.getElementById("catalog-container");
  container.innerHTML = "";

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "catalog-item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Рідкість: <strong>${item.rarity} </strong></p>
    `;
    container.appendChild(div);
  });
}

function sortCatalog(criteria) {
  let sortedCatalog = [...catalog];

  switch (criteria) {
    case "rarity-desc":
      sortedCatalog.sort((a, b) => b.rarity - a.rarity);
      break;
    case "rarity-asc":
      sortedCatalog.sort((a, b) => a.rarity - b.rarity);
      break;
    case "name-asc":
      sortedCatalog.sort((a, b) => a.name.localeCompare(b.name, "en"));
      break;
    case "name-desc":
      sortedCatalog.sort((a, b) => b.name.localeCompare(a.name, "en"));
      break;
    default:
      sortedCatalog = catalog;
      break;
  }

  renderCatalog(sortedCatalog);
}

renderCatalog(catalog);

document.getElementById("sort-select").addEventListener("change", function (e) {
  const selectedValue = e.target.value;
  sortCatalog(selectedValue);
});
