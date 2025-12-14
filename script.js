const DEFAULT_QUERY = 'темный принц';

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');

// функция поиска
function searchMusic(query) {
    const apiUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=20&media=music`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            displayResults(data.results);
        })
        .catch(error => {
            console.error('Ошибка:', error);
            document.getElementById('results').innerHTML = '<p>Ошибка загрузки данных.</p>';
        });
}

// клик по кнопке
searchButton.addEventListener('click', function () {
    const query = searchInput.value.trim();
    if (!query) {
        alert('Введите поисковый запрос!');
        return;
    }
    searchMusic(query);
});

// 🔥 автопоиск при загрузке страницы
window.addEventListener('load', () => {
    searchInput.value = DEFAULT_QUERY;
    searchMusic(DEFAULT_QUERY);
});

function displayResults(results) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    if (results.length === 0) {
        resultsDiv.innerHTML = '<p>Ничего не найдено.</p>';
        return;
    }

    results.forEach(item => {
        const card = document.createElement('div');
        card.className = 'result-card';

        const previewHtml = item.previewUrl
            ? `<audio controls src="${item.previewUrl}"></audio>`
            : '<p>Превью недоступно</p>';

        card.innerHTML = `
            <img src="${item.artworkUrl100}" alt="${item.trackName}">
            <h3>${item.trackName}</h3>
            <p>${item.artistName}</p>
            ${previewHtml}
            <a href="${item.trackViewUrl}" target="_blank">Открыть в iTunes</a>
        `;
        resultsDiv.appendChild(card);
    });
}
