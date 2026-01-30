const API_URL = "https://api.github.com/users/";

// Elements
const searchBtn = document.getElementById('searchBtn');
const displayArea = document.getElementById('displayArea');
const loading = document.getElementById('loading');

// Date Formatter
function formatDate(dateString) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
}

// Fetch User & Repos
async function getDevData(username) {
    const resp = await fetch(API_URL + username);
    if (!resp.ok) throw new Error(`User ${username} not found`);
    const userData = await resp.json();

    const repoResp = await fetch(userData.repos_url + "?sort=created&per_page=5");
    const repos = await repoResp.json();
    
    return { ...userData, repos };
}

// Create Card HTML
function createCardHTML(user, statusClass = "") {
    const reposHTML = user.repos.map(r => `
        <a href="${r.html_url}" target="_blank" class="repo-item">
            ${r.name} ⭐ ${r.stargazers_count}
        </a>
    `).join('');

    return `
        <div class="profile-card ${statusClass}">
            <img src="${user.avatar_url}" alt="${user.name}">
            <h2>${user.name || user.login}</h2>
            <p>@${user.login}</p>
            <p>${user.bio || "This profile has no bio"}</p>
            <div class="stats">
                <span>Followers: ${user.followers}</span> | 
                <span>Joined: ${formatDate(user.created_at)}</span>
            </div>
            <div class="repo-list">
                ${reposHTML}
            </div>
        </div>
    `;
}

// Search Logic
searchBtn.addEventListener('click', async () => {
    const isBattle = !document.getElementById('battleInputs').classList.contains('hidden');
    displayArea.innerHTML = "";
    loading.classList.remove('hidden');

    try {
        if (isBattle) {
            const u1 = document.getElementById('user1Input').value;
            const u2 = document.getElementById('user2Input').value;
            
            const [p1, p2] = await Promise.all([getDevData(u1), getDevData(u2)]);
            
            const score1 = p1.followers + p1.public_repos;
            const score2 = p2.followers + p2.public_repos;

            displayArea.innerHTML = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    ${createCardHTML(p1, score1 >= score2 ? 'winner' : 'loser')}
                    ${createCardHTML(p2, score2 > score1 ? 'winner' : 'loser')}
                </div>
            `;
        } else {
            const user = await getDevData(document.getElementById('usernameInput').value);
            displayArea.innerHTML = createCardHTML(user);
        }
    } catch (err) {
        displayArea.innerHTML = `<p class="error-msg">${err.message}</p>`;
    } finally {
        loading.classList.add('hidden');
    }
});

// UI Toggle Logic
document.getElementById('battleModeBtn').onclick = function() {
    this.classList.add('active');
    document.getElementById('singleModeBtn').classList.remove('active');
    document.getElementById('battleInputs').classList.remove('hidden');
    document.getElementById('singleInput').classList.add('hidden');
};

document.getElementById('singleModeBtn').onclick = function() {
    this.classList.add('active');
    document.getElementById('battleModeBtn').classList.remove('active');
    document.getElementById('battleInputs').classList.add('hidden');
    document.getElementById('singleInput').classList.remove('hidden');
};