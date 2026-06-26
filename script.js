const botao = document.getElementById("buscar");
const input = document.getElementById("pesquisa");
const resultado = document.getElementById("resultado");
const status = document.getElementById("status");
const count = document.getElementById("count");

botao.addEventListener("click", buscarArtista);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarArtista();
});

// botões rápidos
document.querySelectorAll(".artista").forEach(btn => {
    btn.addEventListener("click", () => {
        input.value = btn.textContent;
        buscarArtista();
    });
});

function formatTime(ms) {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    return `${min}:${sec.toString().padStart(2, "0")}`;
}

function buscarArtista() {

    const artista = input.value.trim();

    if (!artista) return;

    resultado.innerHTML = "";
    status.textContent = "🔎 Pesquisando...";
    count.textContent = "";

    fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(artista)}&entity=song&limit=12`)
        .then(res => res.json())
        .then(data => {

            status.textContent = "";

            if (data.results.length === 0) {
                status.textContent = "Nenhum resultado encontrado 😢";
                return;
            }

            count.textContent = `${data.resultCount} músicas encontradas`;

            data.results.forEach(m => {

                const year = new Date(m.releaseDate).getFullYear();
                const image = m.artworkUrl100.replace("100x100bb", "600x600bb");

                resultado.innerHTML += `
                    <div class="bg-white rounded-2xl shadow-lg overflow-hidden">

                        <img src="${image}" class="w-full">

                        <div class="p-4">

                            <h3 class="text-lg font-bold">${m.trackName}</h3>
                            <p class="text-gray-600">${m.artistName}</p>

                            <p class="text-purple-700 mt-1">
                                Álbum: ${m.collectionName}
                            </p>

                            <p class="text-gray-500 text-sm">
                                Ano: ${year || "N/A"}
                            </p>

                            <p class="text-gray-500 text-sm">
                                Duração: ${formatTime(m.trackTimeMillis)}
                            </p>

                            <audio controls class="w-full mt-3">
                                <source src="${m.previewUrl}">
                            </audio>

                        </div>

                    </div>
                `;
            });

        })
        .catch(() => {
            status.textContent = "Erro ao buscar dados da API 😢";
        });
}