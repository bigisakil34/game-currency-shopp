async function getGames() {

    try {

        const response = await fetch("/api/games");

        const data = await response.json();

        return data.games;

    } catch (error) {

        console.error(error);

        return [];

    }

}
async function getProducts(gameId) {

    try {

        const response = await fetch(`/api/products/${gameId}`);

        const data = await response.json();

        return data.products;

    } catch (error) {

        console.error(error);

        return [];

    }

}