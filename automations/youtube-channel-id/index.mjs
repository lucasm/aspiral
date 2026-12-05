import { readFile } from 'node:fs/promises'

import { chromium } from 'playwright'

const TOOL_URL = 'https://seostudio.tools/youtube-channel-id'
const LIVEWIRE_PATH = '/livewire/message/public.tools.youtube-channel-id'

function getChannelName(channelUrl) {
  const url = new URL(channelUrl)
  const host = url.hostname.toLowerCase()

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('A URL precisa usar HTTP ou HTTPS.')
  }

  if (host !== 'youtube.com' && !host.endsWith('.youtube.com')) {
    throw new Error('A URL precisa pertencer ao youtube.com.')
  }

  const pathParts = url.pathname.split('/').filter(Boolean)
  const handle = pathParts.find((part) => part.startsWith('@'))
  const name = handle ? handle.slice(1) : pathParts.at(-1)

  if (!name) {
    throw new Error('Não foi possível identificar o nome do canal pela URL.')
  }

  return decodeURIComponent(name)
}

async function findChannelId(page, channelUrl) {
  await page.getByPlaceholder('https://...').fill(channelUrl)

  const [response] = await Promise.all([
    page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname === LIVEWIRE_PATH &&
        response.request().method() === 'POST'
    ),
    page.getByRole('button', { name: 'Find now', exact: true }).click(),
  ])

  if (!response.ok()) {
    throw new Error(`O site respondeu com HTTP ${response.status()}.`)
  }

  const body = await response.json()
  const youtubeId = body?.serverMemo?.data?.data

  if (typeof youtubeId !== 'string' || !youtubeId) {
    throw new Error('A resposta não contém serverMemo.data.data.')
  }

  await page.waitForFunction(
    () =>
      Array.from(document.querySelectorAll('button')).some(
        (button) =>
          button.textContent?.trim() === 'Find now' && !button.disabled
      ),
    null,
    { timeout: 30_000 }
  )

  return youtubeId
}

async function main() {
  const inputPath = process.argv[2]

  if (!inputPath) {
    throw new Error(
      'Informe o arquivo .txt. Exemplo: npm run automation:youtube-channel-id -- ./canais.txt'
    )
  }

  const contents = await readFile(inputPath, 'utf8')
  const channelUrls = contents
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))

  if (channelUrls.length === 0) {
    throw new Error('O arquivo não contém URLs de canais.')
  }

  const browser = await chromium.launch()

  try {
    const page = await browser.newPage()
    await page.goto(TOOL_URL, { waitUntil: 'domcontentloaded' })

    const results = []
    const errors = []
    const youtubeIdsByUrl = new Map()

    for (const channelUrl of channelUrls) {
      try {
        const name = getChannelName(channelUrl)
        let youtubeId = youtubeIdsByUrl.get(channelUrl)

        if (!youtubeId) {
          youtubeId = await findChannelId(page, channelUrl)
          youtubeIdsByUrl.set(channelUrl, youtubeId)
        }

        results.push({ name, youtubeId })
      } catch (error) {
        errors.push(`${channelUrl}: ${error.message}`)
      }
    }

    console.log(JSON.stringify(results, null, 2))

    if (errors.length > 0) {
      for (const error of errors) {
        console.error(error)
      }

      process.exitCode = 1
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
