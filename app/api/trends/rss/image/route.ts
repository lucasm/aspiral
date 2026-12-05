import { NextResponse } from 'next/server'

const IMAGE_HOST = 'media.trivela.com.br'

export async function GET(request: Request): Promise<NextResponse> {
  const source = new URL(request.url).searchParams.get('src')

  if (!source) {
    return new NextResponse('Parâmetro src ausente.', { status: 400 })
  }

  let imageUrl: URL

  try {
    imageUrl = new URL(source)
  } catch {
    return new NextResponse('URL de imagem inválida.', { status: 400 })
  }

  if (
    imageUrl.protocol !== 'https:' ||
    imageUrl.hostname !== IMAGE_HOST ||
    !imageUrl.pathname.startsWith('/main/')
  ) {
    return new NextResponse('Origem de imagem não permitida.', {
      status: 400,
    })
  }

  try {
    const response = await fetch(imageUrl, {
      headers: {
        Referer: 'https://trivela.com.br/',
        'User-Agent': 'Aspiral/1.0 (+https://aspiral.app)',
      },
      redirect: 'manual',
      next: { revalidate: 86400 },
    })

    const contentType = response.headers.get('content-type')?.split(';', 1)[0]

    if (!response.ok || !contentType?.startsWith('image/')) {
      console.error(
        'Falha ao buscar imagem da Trivela:',
        response.status,
        contentType
      )
      return new NextResponse('Não foi possível carregar a imagem.', {
        status: 502,
      })
    }

    return new NextResponse(response.body, {
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        'Content-Type': contentType,
      },
    })
  } catch (error) {
    console.error('Erro ao buscar imagem da Trivela:', error)
    return new NextResponse('Não foi possível carregar a imagem.', {
      status: 502,
    })
  }
}
