import { NextResponse } from 'next/server'

import type { ITrends } from '@/interfaces/trends'

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  if (country) {
    if (country === 'BR') {
      const mockBrazil: ITrends = {
        title: 'Serviços públicos',
        data: [
          {
            title: 'Assinatura - gov.br',
            url: 'https://www.gov.br/pt-br/servicos/assinatura-eletronica',
          },
          {
            title: 'Reclamação - Consumidor.gov.br',
            url: 'https://www.consumidor.gov.br/pages/principal/',
          },
          {
            title: 'Imposto de Renda - Receita Federal',
            url: 'https://www.gov.br/pt-br/servicos/consultar-meu-imposto-de-renda',
          },
          {
            title: 'Restituição - Receita Federal',
            url: 'https://www.gov.br/pt-br/servicos/consultar-restituicao-de-imposto-de-renda',
          },
          {
            title: 'Dívidas e Pendências Fiscais - Receita Federal',
            url: 'https://www.gov.br/pt-br/servicos/consultar-dividas-e-pendencias-fiscais',
          },
          {
            title: 'Certidão de Regularidade Fiscal - Receita Federal',
            url: 'https://www.gov.br/pt-br/servicos/emitir-certidao-de-regularidade-fiscal',
          },
          {
            title: 'Valores a Receber - Banco Central',
            url: 'https://www.gov.br/pt-br/servicos/consultar-e-solicitar-a-devolucao-de-valores-a-receber',
          },
          {
            title: 'Registrato - Banco Central',
            url: 'https://www.bcb.gov.br/meubc/registrato',
          },
          {
            title: 'Relatório de Empréstimos e Financiamentos - Banco Central',
            url: 'https://www.bcb.gov.br/meubc/relatorioemprestimofinanciamento',
          },
          {
            title: 'Extrato FGTS - Caixa',
            url: 'https://www.caixa.gov.br/beneficios-trabalhador/fgts/extrato-fgts/Paginas/default.aspx',
          },
          {
            title: 'Meu INSS',
            url: 'https://meu.inss.gov.br/',
          },
          {
            title: 'Meu SUS Digital',
            url: 'https://meususdigital.saude.gov.br/',
          },
          {
            title: 'Apoiar ou Propor Ideais Legislativas - Senado Federal',
            url: 'https://www12.senado.leg.br/ecidadania/principalideia',
          },
          {
            title: 'Opinar em Propostas Legislativas - Câmara dos Deputados',
            url: 'https://www.camara.leg.br/enquetes/',
          },
          {
            title: 'Portal da Transparência - Senado Federal',
            url: 'https://senado.leg.br/transparencia',
          },
          {
            title: 'Portal da Transparência - Câmara dos Deputados',
            url: 'https://camara.leg.br/transparencia',
          },
          {
            title: 'Portal da Transparência - Governo Federal',
            url: 'https://portaldatransparencia.gov.br/',
          },
          {
            title: 'Acesso à informação, denúncia, crítica ou elogio - Fala.BR',
            url: 'https://falabr.cgu.gov.br/',
          },
          {
            title:
              'Requerimento à Lei Geral de Proteção de Dados (LGPD) - ANPD',
            url: 'https://www.gov.br/pt-br/servicos/abrir-requerimento-relacionado-a-lgpd',
          },
          {
            title: 'Autoatendimento Eleitoral - TSE',
            url: 'https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral#/',
          },
          {
            title: 'Cartórios de Registro Civil do Brasil',
            url: 'https://www.registrocivil.org.br/',
          },
          {
            title: 'Emitir Passaporte',
            url: 'https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro',
          },
          {
            title: 'Consultar CPF',
            url: 'https://www.gov.br/pt-br/servicos/consultar-cadastro-de-pessoas-fisicas',
          },
          {
            title: 'Proteger CPF',
            url: 'https://www.gov.br/pt-br/servicos/impedir-permitir-participacao-do-meu-cpf-no-cadastro-nacional-de-pessoas-juridicas-cnpj',
          },
          {
            title: 'Consultar CNPJ',
            url: 'https://www.gov.br/pt-br/servicos/consultar-cadastro-nacional-de-pessoas-juridicas',
          },
          {
            title: 'Obter ou Atualizar CNPJ',
            url: 'https://www.gov.br/pt-br/servicos/inscrever-ou-atualizar-cadastro-nacional-de-pessoas-juridicas',
          },
          {
            title: 'Obter Carteira de Trabalho e Previdência Social (CTPS)',
            url: 'https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho',
          },
        ],
      }
      return NextResponse.json(mockBrazil)
    }
    return NextResponse.json(
      { message: 'Unsupported country' },
      { status: 404 }
    )
  } else {
    return new NextResponse('Missing parameters COUNTRY_CODE - ' + country, {
      status: 405,
    })
  }
}
