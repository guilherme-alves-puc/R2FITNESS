# Fotos do site

Cada foto entra no site pelo nome do arquivo (jpg, jpeg, png, webp ou avif). Para trocar uma foto, salve a nova aqui com o mesmo nome. O build gera AVIF/WebP em vários tamanhos sozinho; envie sempre a maior resolução que tiver.

| Arquivo | Onde aparece | Formato ideal |
| --- | --- | --- |
| `hero` | Primeira dobra | Vertical ou quadrada, 1200px+ de largura |
| `manifesto` | Moldura octogonal do manifesto | Assunto no centro (o recorte é quadrado) |
| `estrutura` | Seção Estrutura | Quadrada, bem nítida |
| `treino-musculacao` | Treinos, painel Musculação | Vertical 4:5 |
| `treino-niveis` | Treinos, painel Para todos os níveis | Vertical 4:5 |
| `niveis` | Seção "Independente de onde você começa" | Vertical 3:4 |
| `comunidade` | Seção Resultados | Quadrada |
| `final` | Fundo da chamada final | Horizontal, sem pessoas |

Uma foto de aula coletiva ainda falta: salve como `treino-coletivas` e o painel vermelho de Aulas coletivas passa a mostrar a foto.

`hero`, `estrutura` e `final` são recortes dos quadros de vídeo guardados em `src/assets/originais/` (o recorte tira a legenda que veio gravada na imagem).

O logo original vai em `src/assets/logo.svg` (ou `.png` / `.webp`).

Ao trocar uma foto, revise o texto alternativo (`alt`) dela em `src/pages/index.astro`.
