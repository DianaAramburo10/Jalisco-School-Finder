const searchInput = document.querySelector("#searchInput");
const municipioSelect = document.querySelector("#municipioSelect");
const nivelSelect = document.querySelector("#nivelSelect");
const searchBtn = document.querySelector("#searchBtn");
const resultsDiv = document.querySelector("#results");

//so it can populate dropdowns when page loads 
function init() {
  municipios.data.forEach((mun) => {
    const option = document.createElement("option");
    option.value = mun;
    option.textContent = mun; 
    municipioSelect.appendChild(option);
  });

  //Fill niveles dropdown
  niveles.data.forEach((nivel) => {
    const option = document.createElement("option");
    option.value = nivel;
    option.textContent = nivel;
    nivelSelect.appendChild(option);
  });

  //Para que no se vea vacio show all
  renderCards(escuelas.data);
}

//Render function: takes an array and prints cards
function renderCards(list) {
  // Clear old results
  resultsDiv.innerHTML = "";

  //Si no se encontró nada show a friendly message
  if (list.length === 0) {
    resultsDiv.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; font-weight:bold;">
      No schools found. Try different filters.
    </p>`;
    return;
  }

  // Create cards
  list.forEach((school) => {
    resultsDiv.innerHTML += `
      <div class="card">
        <h3>${school.nombre}</h3>
        <p>Clave: <span>${school.clave}</span></p>
        <p>Location: <span>${school.municipio}, ${school.abrev}</span></p>
        <div class="badge">${school.control}</div>
      </div>
    `;
  });
}

//Search function: filter based on input y dropdowns 
function search() {
  const text = searchInput.value.trim().toLowerCase();
  const selectedMunicipio = municipioSelect.value;
  const selectedNivel = nivelSelect.value;

  const filtered = escuelas.data.filter((school) => {
    const matchesName = school.nombre.toLowerCase().includes(text);

    // If user didn't pick municipio, it should match everything
    const matchesMunicipio =
      selectedMunicipio === "" || school.municipio === selectedMunicipio;

    // If user didn't pick nivel, it should match everything
    const matchesNivel = selectedNivel === "" || school.nivel === selectedNivel;

    return matchesName && matchesMunicipio && matchesNivel;
  });

  renderCards(filtered);
}

searchBtn.addEventListener("click", search);

init();