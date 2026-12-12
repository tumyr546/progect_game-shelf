const createGameCard = ({ title, year, genre, platform, rating, hoursPlayed, cover }) => `
    <li class="game-card">
        <article>
            <div class="game-card__cover">
                <img class="game-card__img" src="${cover}" alt="${title}" width="273" height="182" loading="lazy">
                <span class="game-card__badge game-card__year">${year}</span>
                <span class="game-card__badge game-card__rating">${rating}</span>
            </div>
            <div class="game-card__body">
                <p class="game-card__genre">${genre}</p>
                <h3 class="game-card__title">${title}</h3>
                <div class="game-card__meta">
                    <span>${platform}</span>
                    <span class="game-card__hours">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>
                        ${hoursPlayed}h played
                    </span>
                </div>
            </div>
        </article>
    </li>`;

export const renderGames = (gameContainer, games) => {
    if (!gameContainer) {
        console.error("Відсутній контейнер для ігор");
        return;
    }

    gameContainer.innerHTML = games.map(createGameCard).join("");

    gameContainer.querySelectorAll(".game-card__img").forEach((img) => {
        img.addEventListener("error", () => {
            img.style.visibility = "hidden";
        });
    });
};
