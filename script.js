// script.js - Implementação do Countryle sem API externa
document.addEventListener('DOMContentLoaded', function () {
  const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}
  const guessInput = document.getElementById('guess-input');
  const submitButton = document.getElementById('submit-guess');
  const errorMessage = document.getElementById('error-message');
  const attemptsContainer = document.getElementById('attempts-container');
  const countriesList = document.getElementById('countries-list');

  // Lista local de países (mesmo formato usado no restante do código)
  const PAISES_LOCAIS = [
    { name: { common: "Brazil" }, continents: ["South America"], latlng: [-14.235, -51.9253], population: 215300000 },
    { name: { common: "Argentina" }, continents: ["South America"], latlng: [-38.4161, -63.6167], population: 46200000 },
    { name: { common: "Portugal" }, continents: ["Europe"], latlng: [39.3999, -8.2245], population: 10400000 },
    { name: { common: "Spain" }, continents: ["Europe"], latlng: [40.4637, -3.7492], population: 48000000 },
    { name: { common: "France" }, continents: ["Europe"], latlng: [46.2276, 2.2137], population: 68000000 },
    { name: { common: "Germany" }, continents: ["Europe"], latlng: [51.1657, 10.4515], population: 83800000 },
    { name: { common: "United Kingdom" }, continents: ["Europe"], latlng: [55.3781, -3.436], population: 67700000 },
    { name: { common: "United States" }, continents: ["North America"], latlng: [37.0902, -95.7129], population: 334900000 },
    { name: { common: "Canada" }, continents: ["North America"], latlng: [56.1304, -106.3468], population: 40000000 },
    { name: { common: "Mexico" }, continents: ["North America"], latlng: [23.6345, -102.5528], population: 128500000 },
    { name: { common: "Japan" }, continents: ["Asia"], latlng: [36.2048, 138.2529], population: 124500000 },
    { name: { common: "China" }, continents: ["Asia"], latlng: [35.8617, 104.1954], population: 1411000000 },
    { name: { common: "India" }, continents: ["Asia"], latlng: [20.5937, 78.9629], population: 1428000000 },
    { name: { common: "Australia" }, continents: ["Oceania"], latlng: [-25.2744, 133.7751], population: 26400000 },
    { name: { common: "South Africa" }, continents: ["Africa"], latlng: [-30.5595, 22.9375], population: 60400000 },
    { name: { common: "Egypt" }, continents: ["Africa"], latlng: [26.8206, 30.8025], population: 111000000 },
    { name: { common: "Nigeria" }, continents: ["Africa"], latlng: [9.082, 8.6753], population: 223800000 },
    { name: { common: "Italy" }, continents: ["Europe"], latlng: [41.8719, 12.5674], population: 58800000 }
  ];

  let allCountries = [];
  let targetCountry = null;
  let attempts = 0;
  const maxAttempts = 6;
  let gameOver = false;

  function loadCountries() {
    // Ordena em ordem alfabética para facilitar no datalist
    allCountries = [...PAISES_LOCAIS].sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );

    targetCountry = allCountries[Math.floor(Math.random() * allCountries.length)];

    countriesList.innerHTML = "";
    allCountries.forEach(country => {
      const option = document.createElement('option');
      option.value = country.name.common;
      countriesList.appendChild(option);
    });

    console.log("Países carregados localmente:", allCountries.length);
  }

  loadCountries();

  submitButton.addEventListener('click', function () {
    if (gameOver) return;

    const guess = guessInput.value.trim();
    if (!guess) {
      errorMessage.textContent = "Por favor, digite um país.";
      return;
    }

    const guessedCountry = allCountries.find(c =>
      c.name.common.toLowerCase() === guess.toLowerCase()
    );

    if (!guessedCountry) {
      errorMessage.textContent = "País não encontrado. Tente outro.";
      return;
    }

    errorMessage.textContent = "";
    attempts++;

    displayCountryInfo(guessedCountry);

    if (guessedCountry.name.common === targetCountry.name.common) {
      endGame(true);
      return;
    }

    if (attempts >= maxAttempts) {
      endGame(false);
    }

    guessInput.value = "";
  });

  function displayCountryInfo(country) {
    const attemptDiv = document.createElement('div');
    attemptDiv.className = 'attempt';

    const nameElement = document.createElement('h3');
    nameElement.textContent = country.name.common;
    attemptDiv.appendChild(nameElement);

    const hemisphere = getHemisphere(country);
    const targetHemisphere = getHemisphere(targetCountry);
    const hemisphereElement = document.createElement('div');
    hemisphereElement.className = `info-item ${hemisphere === targetHemisphere ? 'correct' : 'incorrect'}`;
    hemisphereElement.textContent = `Hemisfério: ${hemisphere}`;
    attemptDiv.appendChild(hemisphereElement);

    const continent = country.continents[0];
    const targetContinent = targetCountry.continents[0];
    const continentElement = document.createElement('div');
    continentElement.className = `info-item ${continent === targetContinent ? 'correct' : 'incorrect'}`;
    continentElement.textContent = `Continente: ${continent}`;
    attemptDiv.appendChild(continentElement);

    const population = country.population;
    const targetPopulation = targetCountry.population;
    const populationDiff = Math.abs(population - targetPopulation) / targetPopulation;

    const populationElement = document.createElement('div');
    populationElement.className = 'info-item';

    if (population === targetPopulation) {
      populationElement.classList.add('population-exact');
    } else if (populationDiff <= 0.2) {
      populationElement.classList.add('population-close');
    } else {
      populationElement.classList.add('population-far');
    }

    populationElement.textContent = `População: ${population.toLocaleString()}`;

    const populationArrow = document.createElement('span');
    populationArrow.className = 'arrow';
    populationArrow.textContent = population > targetPopulation ? '↓' : '↑';
    populationElement.appendChild(populationArrow);

    attemptDiv.appendChild(populationElement);

    const coords = country.latlng;
    const targetCoords = targetCountry.latlng;
    const coordsElement = document.createElement('div');
    coordsElement.className = 'info-item';
    coordsElement.textContent = `Coordenadas: ${coords[0]?.toFixed(2) || 'N/A'}, ${coords[1]?.toFixed(2) || 'N/A'}`;

    if (coords && targetCoords) {
      const directionArrow = document.createElement('span');
      directionArrow.className = 'arrow';
      directionArrow.textContent = getDirectionArrow(coords, targetCoords);
      coordsElement.appendChild(directionArrow);
    }

    attemptDiv.appendChild(coordsElement);
    attemptsContainer.appendChild(attemptDiv);
  }

  function getHemisphere(country) {
    if (!country.latlng || country.latlng.length < 2) return 'Desconhecido';
    const [lat, lng] = country.latlng;
    return `${lat >= 0 ? 'Norte' : 'Sul'} / ${lng >= 0 ? 'Leste' : 'Oeste'}`;
  }

  function getDirectionArrow(fromCoords, toCoords) {
    const [fromLat, fromLng] = fromCoords;
    const [toLat, toLng] = toCoords;
    const latDiff = toLat - fromLat;
    const lngDiff = toLng - fromLng;

    let arrow = '';
    if (latDiff > 5) arrow += '↑';
    else if (latDiff < -5) arrow += '↓';

    if (lngDiff > 5) arrow += '→';
    else if (lngDiff < -5) arrow += '←';

    return arrow || '✓';
  }

  function endGame(win) {
    gameOver = true;
    guessInput.disabled = true;
    submitButton.disabled = true;

    const targetDiv = document.getElementById('target-country');
    targetDiv.classList.remove('hidden');

    document.getElementById('target-name').textContent = targetCountry.name.common;

    const targetInfo = document.getElementById('target-info');
    targetInfo.innerHTML = `
      <p><strong>Hemisfério:</strong> ${getHemisphere(targetCountry)}</p>
      <p><strong>Continente:</strong> ${targetCountry.continents[0]}</p>
      <p><strong>População:</strong> ${targetCountry.population.toLocaleString()}</p>
      <p><strong>Coordenadas:</strong> ${targetCountry.latlng[0]?.toFixed(2) || 'N/A'}, ${targetCountry.latlng[1]?.toFixed(2) || 'N/A'}</p>
    `;

    if (win) {
      errorMessage.textContent = `Parabéns! Você acertou em ${attempts} tentativa(s).`;
      errorMessage.style.color = 'green';
    } else {
      errorMessage.textContent = 'Fim de jogo! Você não conseguiu adivinhar o país.';
    }
  }
});