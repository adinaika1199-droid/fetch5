
<script>
    async function getWords() {
            const words = document.getElementById("words");

    words.innerHTML = "Loading...";

    try {
                const response = await fetch(
    "https://random-word-api.herokuapp.com/word?number=5"
    );

    const data = await response.json();

                words.innerHTML = data.map(word =>
    `<span class="badge bg-primary fs-6 m-1 p-2">${word}</span>`
    ).join("");

            } catch (error) {
        words.innerHTML =
        '<p class="text-danger">Error loading words!</p>';
            }
        }

    getWords();
</script>
