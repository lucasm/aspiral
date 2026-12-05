# YouTube Channel ID

Lê uma URL de canal do YouTube por linha, consulta o SEO Studio no navegador e imprime um array JSON com `name` e `youtubeId`. Linhas vazias e linhas começando com `#` são ignoradas.

## Usar

Instale as dependências do projeto e o Chromium do Playwright uma vez:

```sh
npm install
npx playwright install chromium
```

Crie o arquivo `canais.txt` dentro de `automations/youtube-channel-id/`:

```text
https://www.youtube.com/@diariodeleituras
https://www.youtube.com/@outrocanal
```

Execute passando o caminho do arquivo:

```sh
npm run automation:youtube-channel-id -- automations/youtube-channel-id/canais.txt
```

O resultado vai para `stdout`, por exemplo:

```json
[
  {
    "name": "diariodeleituras",
    "youtubeId": "UCFFuUVMGPfX9gpHIoPCc8wg"
  }
]
```

Falhas por URL são informadas em `stderr`; o processamento continua para os demais canais e o processo termina com código diferente de zero se houver alguma falha. Para criar outra automação leve, adicione uma pasta própria em `automations/`.
