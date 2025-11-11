const input = document.getElementById('search');
const suggestions = document.getElementById('suggestions');
const repoList = document.getElementById('repoList');

// debounce функция
function debounce(fn, delay = 400) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}

// запрос к API GitHub
async function fetchRepos(query) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=5`;
    const response = await fetch(url);
    if (!response.ok) return [];
    const data = await response.json();
    return data.items || [];
}

// отображение подсказок
function showSuggestions(repos) {
    suggestions.innerHTML = '';
    repos.forEach(repo => {
        const div = document.createElement('div');
        div.textContent = repo.name;
        div.addEventListener('click', () => addRepo(repo));
        suggestions.appendChild(div);
    });
}

// добавление репозитория в список
function addRepo(repo) {
    const repoDiv = document.createElement('div');
    repoDiv.className = 'repo';
    repoDiv.innerHTML = `
    <p>
      <strong>Name:</strong> ${repo.name}<br>
      <strong>Owner:</strong> ${repo.owner.login}<br>
      <strong>Stars:</strong> ${repo.stargazers_count}
    </p>
    <button class="remove-btn">✖</button>
  `;
    repoDiv.querySelector('.remove-btn').addEventListener('click', () => repoDiv.remove());
    repoList.appendChild(repoDiv);

    input.value = '';
    suggestions.innerHTML = '';
}

// обработка ввода
input.addEventListener('input', debounce(async() => {
    const query = input.value.trim();
    if (!query) {
        suggestions.innerHTML = '';
        return;
    }
    const repos = await fetchRepos(query);
    showSuggestions(repos);
}, 500));