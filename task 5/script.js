const loadButton = document.getElementById("loadButton");
const usersContainer = document.getElementById("users");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const status = document.getElementById("status");
loadButton.addEventListener("click", fetchUsers);
async function fetchUsers() {
    loading.classList.remove("hidden");
    error.classList.add("hidden");
    usersContainer.innerHTML = "";
    status.textContent = "Loading...";
    loadButton.disabled = true;
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }
        const users = await response.json();
        users.forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";
            const firstLetter =
                user.name.charAt(0).toUpperCase();
            card.innerHTML = `
                <div class="user-top">
                    <div class="avatar">
                        ${firstLetter}
                    </div>
                    <div>
                        <h3>${user.name}</h3>
                        <p class="username">
                            @${user.username}
                        </p>
                    </div>
                </div>
                <div class="info">
                    <strong>📧</strong>
                    <span>${user.email}</span>
                </div>
                <div class="info">
                    <strong>📞</strong>
                    <span>${user.phone}</span>
                </div>
                <div class="info">
                    <strong>🌐</strong>
                    <span>${user.website}</span>
                </div>
                <div class="info">
                    <strong>🏢</strong>
                    <span>${user.company.name}</span>
                </div>
            `;
            usersContainer.appendChild(card);
        });
        status.textContent =
            `${users.length} Users Loaded`;
    }
    catch (err) {
        console.error(err);
        error.textContent =
            "Unable to fetch users. Please check your internet connection.";
        error.classList.remove("hidden");
        status.textContent = "API Error";
    }
    finally {
        loading.classList.add("hidden");
        loadButton.disabled = false;
    }
}