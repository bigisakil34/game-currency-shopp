function createGameCard(game) {

    return `

    <article class="game-card">

        <img src="${game.image}" alt="${game.name}">

        <div class="game-content">

            <h3>${game.name}</h3>

            <p>${game.currency}</p>

            <span>от $${game.price}</span>

            <button
                class="btn btn-primary buy-btn"
                data-id="${game.id}">

                Купить

            </button>

        </div>

    </article>

    `;

}

function renderGames(games) {

    const gamesGrid = document.querySelector(".games-grid");

    gamesGrid.innerHTML = games
        .map(createGameCard)
        .join("");

}
