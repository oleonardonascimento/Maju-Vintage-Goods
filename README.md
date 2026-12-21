# Maju Vintage Goods — site

> Histórias que mudam de casa.

Site da **Maju Vintage Goods**, empresa de garagens com curadoria em Brasília. A Maju avalia, inventaria e passa adiante as peças de casas inteiras (lustres, cristais, prataria, louças, arte sacra e móveis de época) em garagens feitas na própria residência.

O site é uma vitrine editorial. **Não há venda online**: toda reserva e todo contato acontecem pelo WhatsApp.

## O que o site faz

- Apresenta a marca, o propósito e a história das sócias.
- Mostra as garagens e a coleção em pré-venda, com botão **Reservar** que abre o WhatsApp com a mensagem pronta (nome e código da peça).
- Explica como funciona o serviço para quem vai passar a casa adiante (avaliação, curadoria, fotos, pré-venda, garagem e repasse).
- Leva o visitante ao **grupo VIP** de avisos e ao **pedido de avaliação da casa**.

## Tecnologias

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 e TypeScript
- Tailwind CSS 4
- Fontes: Playfair Display (títulos) e Jost (textos), via Google Fonts

O front-end parte do template *mono e-commerce*, adaptado à identidade visual da Maju (Brand Book de novembro de 2026).

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 20.9 ou mais novo.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre o site em http://localhost:3000
```

Para gerar a versão de produção:

```bash
npm run build
npm start
```

Para gerar um site estático (pasta `out/`):

```bash
STATIC_EXPORT=1 npx next build
```

No Windows (PowerShell): `$env:STATIC_EXPORT=1; npx next build`.

## Estrutura

```
app/
  layout.tsx            metadados, idioma e fontes
  page.tsx              ordem das seções da página
  globals.css           cores e fontes da marca
components/
  header.tsx            menu fixo e botão do grupo VIP
  sections/             uma seção por arquivo (abertura, garagens, como funciona,
                        galeria, coleção, números, sobre, rodapé)
lib/
  images.ts             mapa de imagens, número do WhatsApp e links prontos
public/images/maju/     fotos do site
IMAGENS.md              lista de fotos que ainda faltam
```

## Configuração

### Número do WhatsApp

Em `lib/images.ts`, preencha a constante com o DDI, o DDD e o número, sem espaços:

```ts
export const WHATSAPP = "5561999999999";
```

Todos os botões do site (reservar, grupo VIP, avaliação) usam esse número.

### Fotos

As fotos ficam em `public/images/maju/`. Para trocar uma foto, salve o arquivo novo **com o mesmo nome**. O mapa de qual arquivo aparece em cada lugar está em `lib/images.ts`.

- **Fotos de ambiente:** [Pexels](https://www.pexels.com/license/), licença gratuita com uso comercial permitido.
- **Galeria e peças da coleção:** precisam ser fotos reais da Maju, nunca de banco de imagens.

Use JPG com pelo menos 1600 px de largura nas fotos horizontais e 1200 px de altura nas verticais.

### Cores da marca

| Cor | Código | Uso |
|---|---|---|
| Creme | `#FAF5E7` | Fundo |
| Borgonha | `#390F13` | Textos e fundos escuros |
| Vinho | `#6B1E27` | Apoio |
| Cacau | `#362017` | Apoio |
| Dourado | `#B08A4E` / `#D4B06A` | Acento |

## Tom de voz

O texto do site segue o Brand Book: acolhedor, sofisticado e narrativo.

- Use **"passar adiante"** em vez de "vender" e **"novo dono"** em vez de "comprador".
- Não use: usado, segunda mão, barato, promoção, liquidação, desapego, bazar.

## Pendências para o lançamento

- [ ] Número do WhatsApp, Instagram, horário de atendimento e CNPJ
- [ ] Fotos reais da galeria do Lago Sul (4) e das peças da coleção (3)
- [ ] Data e bairro da próxima garagem
- [ ] Dados reais das peças (nome, código, época, material e estado)
- [ ] Ficha completa da peça com lista de espera
- [ ] Perguntas frequentes e política de privacidade
- [ ] Imagem de compartilhamento (og:image) e dados estruturados para o Google
- [ ] Domínio, hospedagem e e-mail profissional

## Licença

Código e textos © 2026 Maju Vintage Goods. Todos os direitos reservados.
As fotos de ambiente seguem a [licença do Pexels](https://www.pexels.com/license/).
