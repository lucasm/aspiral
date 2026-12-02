# API de vídeos

## Endpoint

`GET /api/feedVideo?locale=pt-BR&category=Tecnologia`

O componente `WidgetVideo` chama esta rota. As chamadas à YouTube Data API são
feitas no servidor; a chave não é enviada ao navegador.

### Parâmetros

| Parâmetro | Obrigatório | Regra |
| --- | --- | --- |
| `category` | Sim | Nome da categoria presente nos dados do locale. A comparação não diferencia maiúsculas de minúsculas. |
| `locale` | Não | Define os dados de categorias e canais. O padrão é `pt-BR`. |

As categorias e os canais vêm de `locales/<locale>.json`. A rota considera cada
fonte e seus itens diretos em `child`; entradas sem `videoYoutubeId` são
ignoradas.

## Consulta ao YouTube

- `YOUTUBE_API_KEY` deve estar configurada no ambiente do servidor.
- Para cada canal, a rota consulta o primeiro item da playlist de uploads. O ID
  de canal com prefixo `UC` é convertido para o prefixo `UU` da playlist.
- As consultas de canais são executadas em paralelo.
- As visualizações de todos os vídeos encontrados são consultadas em uma única
  chamada de estatísticas, e os resultados são ordenados por visualizações
  decrescentes.
- As chamadas upstream têm timeout de 8 segundos.
- O cache do `fetch` do Next.js (`next.revalidate`) mantém cada resposta
  upstream por 30 minutos. O cache é por chamada/URL ao YouTube, não do JSON
  completo de `/api/feedVideo`; a rota ainda processa cada requisição recebida.
- Em implantações com várias instâncias próprias, configure um cache compartilhado
  do Next.js se as instâncias precisarem reutilizar a mesma entrada de cache.

## Respostas

Sucesso (`200`):

```json
{
  "data": [
    {
      "author": "Canal",
      "title": "Título do vídeo",
      "image": "https://...",
      "url": "VIDEO_ID",
      "channelName": "Nome configurado do canal",
      "rank": 1234
    }
  ]
}
```

`rank` contém a contagem de visualizações; se a consulta de estatísticas falhar,
o valor é `0`. Se algumas consultas de canal falharem, os vídeos obtidos ainda
são retornados e a resposta inclui `errors`, com o nome do canal e a falha.
Se a categoria não tiver canais configurados, a resposta é `200` com `data: []`.

| Status | Condição | Corpo |
| --- | --- | --- |
| `400` | Parâmetro `category` ausente | `{ "error": "Missing required parameter: category" }` |
| `500` | `YOUTUBE_API_KEY` ausente ou erro inesperado da rota | Objeto JSON com `error`; erros inesperados também incluem `message`. |
