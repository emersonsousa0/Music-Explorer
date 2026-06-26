Music Explorer

Projeto web que consome a iTunes Search API para buscar músicas de artistas e exibir resultados de forma dinâmica e responsiva.

 Tecnologias
HTML5
Tailwind CSS
JavaScript (Vanilla)
Fetch API
🔎 API utilizada

iTunes Search API
https://itunes.apple.com/search

 Parâmetros usados:

term → nome do artista
entity=song → retorna músicas
limit=12 → limite de resultados
⚙️ Funcionalidades

✔ Busca por artista
✔ Botões de pesquisa rápida
✔ Pesquisa ao pressionar Enter
✔ Cards com músicas
✔ Imagem do álbum
✔ Nome da música, artista e álbum
✔ Ano de lançamento
✔ Duração da música
✔ Contador de resultados
✔ Loading de pesquisa
✔ Mensagem de “nenhum resultado encontrado”
✔ Layout responsivo

  Decisões técnicas
Uso de Tailwind CSS para agilizar estilização e responsividade
Uso de JavaScript puro (sem frameworks) para atender o requisito acadêmico
Consumo de API via fetch para dados dinâmicos
  Limitações
- Apenas prévia de áudio (30s)
- Dependência de internet
- Imagens variam em qualidade
- Resultados dependem do termo pesquisado