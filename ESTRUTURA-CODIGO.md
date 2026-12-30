# Estrutura do Código — Matrix Rodas e Pneus

Este documento explica o que cada arquivo e cada parte principal do projeto faz.

## Visão geral

O projeto é um site estático. Isso significa que ele não possui servidor de aplicação, banco de dados ou backend próprio. O navegador carrega:

1. `index.html` — estrutura e conteúdo da página.
2. `style.css` — aparência, cores, tamanhos, responsividade e modo escuro.
3. `script.js` — comportamento interativo.
4. `assets/` — imagens, ícones, favicon e logo.
5. `.github/workflows/static.yml` — publicação automática no GitHub Pages.

O site funciona diretamente em navegador, mas é melhor acessá-lo por um servidor local, como `http://localhost:8000`.

---

## Estrutura de pastas

```text
site-de-exebicao/
├── .github/
│   └── workflows/
│       └── static.yml
├── matrix-rodas-e-pneus/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│       ├── Logo Matrix Rodas e Pneus.png
│       ├── favicon.svg
│       ├── logo-matrix.svg
│       ├── alinhamento.jpg
│       ├── balanceamento.jpg
│       ├── capacitacao.jpg
│       ├── freios.jpg
│       ├── honestidade.jpg
│       ├── motor.jpg
│       ├── rodas.jpg
│       ├── suspensao.jpg
│       ├── transparencia.jpg
│       └── test_img.jpg
└── ESTRUTURA-CODIGO.md
```

---

# `matrix-rodas-e-pneus/index.html`

O `index.html` contém toda a estrutura visual e o conteúdo mostrado ao visitante.

## Cabeçalho do documento

Antes de `<body>`, o arquivo contém:

- `<!DOCTYPE html>` — informa ao navegador que o arquivo usa HTML5.
- `<html lang="pt-BR">` — define o idioma principal como português do Brasil.
- `<meta charset="UTF-8">` — permite acentos e caracteres especiais.
- `<meta name="viewport">` — faz o site se adaptar a celulares e tablets.
- `<title>` — título exibido na aba do navegador.
- Favicon e cor do tema do navegador.
- Meta description e keywords — ajudam SEO.
- Open Graph — melhora a aparência do link em redes sociais.
- CSP e headers defensivos — regras de segurança do navegador.
- Google Fonts — fontes Inter e Plus Jakarta Sans.
- Font Awesome — ícones de telefone, WhatsApp, estrelas, carro, engrenagem etc.
- `<link rel="stylesheet" href="style.css">` — carrega o arquivo de aparência.

## Top bar

A faixa superior contém:

- Endereço da oficina.
- Horário de atendimento.
- Instagram.
- Telefone.
- WhatsApp.

## Header e menu

O header contém:

- Logo oficial Matrix.
- Menu de navegação.
- Botão de modo claro/escuro.
- Botão de atendimento WhatsApp.
- Botão do menu mobile.

Os links do menu apontam para seções da própria página, por exemplo:

- `#inicio`
- `#ofertas`
- `#pilares`
- `#orcamento`
- `#avaliacoes`
- `#localizacao`

## Hero

A primeira dobra da página contém:

- Título principal.
- Texto explicando os serviços.
- Botão para WhatsApp.
- Botão para ver serviços.
- Destaques:
  - 100% garantia.
  - Parcelamento.
  - Diagnóstico digital.
  - 4.5 estrelas no Google.

## Ticker promocional

Faixa com mensagens rápidas:

- Diagnóstico transparente.
- Fotos e vídeos pelo WhatsApp.
- Sem troca de peças sem autorização.
- Equipe técnica capacitada.

## Serviços

Seção `#ofertas` com seis cards:

1. Suspensão.
2. Freios.
3. Alinhamento 3D.
4. Balanceamento.
5. Motor Flex/Gasolina.
6. Reforma/Diamantação de rodas.

Cada card contém:

- Foto.
- Nome do serviço.
- Descrição.
- Preço ou condição.
- Benefícios.
- Botão para abrir o modal.
- Botão para orçamento no WhatsApp.

Ao clicar no card ou no botão de foto, o JavaScript abre o modal com detalhes completos.

## Pilares

Seção `#pilares` com três blocos:

- Transparência.
- Honestidade.
- Capacitação técnica.

## Simulador de orçamento

Seção `#orcamento` com:

- Texto explicativo.
- Checklist de benefícios.
- Telefone direto.
- Formulário com:
  - Modelo/ano do veículo.
  - Procedimento.
  - Motorização.
  - Prazo.
  - Observações.

O formulário não envia dados para um servidor. Ele monta uma mensagem e abre o WhatsApp com o pedido de orçamento.

## Avaliações

Seção `#avaliacoes` com:

- Selo “Avaliação no Google: 4.5 / 5.0”.
- Quatro estrelas completas e uma meia estrela.
- Três cards de avaliações reais:
  - Borges Borges Menezes.
  - Agnao Bueno de Souza.
  - Thiago Cesar Cancio.

O terceiro card mostra 5 estrelas, mas não inventa comentário porque o print não contém texto escrito.

## Localização

Seção `#localizacao` com:

- Endereço completo.
- Telefone.
- WhatsApp.
- Horário.
- Botões para Google Maps e Waze.
- Iframe do Google Maps.

## Rodapé

O rodapé contém:

- Logo/nome da empresa.
- Texto institucional.
- Redes sociais.
- Lista de serviços.
- Contato.
- Horário.
- Copyright.

## Modal de serviço

O modal `#photoModal` aparece ao clicar em um serviço. Ele mostra:

- Foto em alta definição.
- Título.
- Badge.
- Descrição.
- Lista do que é feito.
- Botão para WhatsApp.

## Botão flutuante de WhatsApp

Botão fixo no canto da tela que abre o WhatsApp.

## Script principal

No final do HTML:

```html
<script src="script.js"></script>
```

Isso carrega o JavaScript responsável pelas interações.

---

# `matrix-rodas-e-pneus/script.js`

O JavaScript controla o comportamento da página.

## `serviceCatalog`

Banco de dados local dos seis serviços. Cada serviço possui:

- `title` — título do modal.
- `badge` — texto pequeno de categoria.
- `image` — caminho da foto.
- `desc` — descrição completa.
- `includes` — lista de itens realizados.
- `whatsappText` — texto enviado ao WhatsApp.

Esse catálogo evita repetir os dados em vários lugares.

## `openPhotoModal(serviceKey)`

Recebe a chave do serviço, por exemplo `suspensao`, `freios` ou `motor`.

Ela:

- Busca o serviço no `serviceCatalog`.
- Encontra os elementos do modal.
- Atualiza foto, título, badge, descrição e lista.
- Monta o link do WhatsApp com `encodeURIComponent`.
- Abre o modal.
- Impede rolagem da página enquanto o modal está aberto.

## `closePhotoModal()`

Fecha o modal e devolve a rolagem normal ao body.

## Evento `DOMContentLoaded`

Executado depois que o HTML termina de carregar.

Esse bloco controla:

- Fechar modal ao clicar fora.
- Fechar modal com tecla Escape.
- Abrir/fechar menu mobile.
- Trocar ícone do menu entre hambúrguer e X.
- Fechar menu ao clicar em um link.
- Alterar sombra/padding do header ao rolar.
- Montar a mensagem do formulário.
- Abrir o WhatsApp com o pedido de orçamento.

## Formulário de orçamento

O formulário:

1. Impede o envio tradicional com `e.preventDefault()`.
2. Lê os campos.
3. Remove espaços extras do veículo e observações.
4. Monta uma mensagem formatada.
5. Converte a mensagem com `encodeURIComponent`.
6. Abre o WhatsApp no número `5562992985857`.

Não envia dados para servidor.

## Modo claro/escuro

Segundo bloco `DOMContentLoaded`:

- Busca o botão `theme-toggle`.
- Lê a preferência salva em `localStorage`.
- Aplica `body.dark-mode`.
- Troca ícone e texto do botão.
- Atualiza `aria-label` e `aria-pressed`.
- Salva a preferência `matrix-theme`.

Quando o usuário troca o tema, o CSS aplica as regras `body.dark-mode`.

---

# `matrix-rodas-e-pneus/style.css`

O CSS controla toda a aparência do site.

## Estrutura geral

O arquivo começa com:

- Variáveis CSS em `:root`.
- Reset de margens/padding.
- Configuração global de fonte.
- Corpo da página.
- Scrollbar.
- Links.
- Container.
- Classes utilitárias.

## Blocos principais

O CSS possui blocos para:

- Top bar.
- Header e navegação.
- Botões.
- Hero.
- Ticker.
- Títulos das seções.
- Cards de serviços.
- Pilares.
- Formulário.
- Avaliações.
- Localização.
- Rodapé.
- Modal.
- Botão flutuante WhatsApp.
- Responsividade.

## Responsividade

Há várias regras `@media`.

Elas alteram:

- Quantidade de colunas.
- Tamanho da fonte.
- Espaçamento.
- Menu mobile.
- Layout do hero.
- Cards de serviços.
- Cards de avaliações.
- Formulário.
- Grid de pilares.

## Modo claro

O tema claro usa:

- Fundo branco/cinza claro.
- Texto azul escuro.
- Vermelho da marca.
- Bordas cinza claro.

## Modo escuro

O modo escuro é ativado pela classe:

```css
body.dark-mode
```

As regras `body.dark-mode` alteram:

- Fundo da página.
- Fundo dos cards.
- Cor do texto.
- Cor das bordas.
- Campos do formulário.
- Header.
- Ticker.
- Avaliações.
- Pilares.
- Selo do Google.

## Contraste específico

O arquivo contém várias regras finais de contraste. Elas foram adicionadas para corrigir conflitos entre regras antigas.

Exemplos:

- Avaliações: texto claro no fundo escuro.
- Selo Google: fundo escuro e texto claro.
- Ticker: bordô escuro com texto branco.
- Formulário: labels/placeholders legíveis.
- Checklist: títulos brancos e textos cinza claro.
- Logo: adaptação ao tema.

## Importante sobre o CSS

O `style.css` é um arquivo acumulativo. Ele contém regras antigas, regras de redesign e regras finais de correção.

Por isso:

- Algumas regras aparecem repetidas.
- Algumas regras usam `!important`.
- Uma regra final pode sobrescrever uma regra anterior.
- Alterar uma regra antiga nem sempre muda o resultado.

Ao ajustar o site, é importante procurar a regra final correspondente ao elemento.

---

# `matrix-rodas-e-pneus/assets/`

Contém os arquivos usados pela página.

## Imagens principais

- `suspensao.jpg`
- `freios.jpg`
- `alinhamento.jpg`
- `balanceamento.jpg`
- `motor.jpg`
- `rodas.jpg`

São usadas nos cards de serviços, modal e hero.

## Logos

- `Logo Matrix Rodas e Pneus.png` — logo oficial usada no header.
- `logo-matrix.svg` — versão vetorial antiga/alternativa.
- `favicon.svg` — ícone exibido na aba do navegador.

## Imagens institucionais

- `transparencia.jpg`
- `honestidade.jpg`
- `capacitacao.jpg`

São usadas nos pilares ou podem ser usadas em futuras alterações.

## Outros

- `test_img.jpg` — imagem de teste.
- `Logo Matrix Rodas e Pneus.png` — imagem oficial enviada pelo cliente.

---

# `.github/workflows/static.yml`

Workflow de publicação automática no GitHub Pages.

Quando ocorre:

- Push na branch `main`.
- Execução manual `workflow_dispatch`.

Ele:

1. Baixa o repositório com `actions/checkout`.
2. Configura GitHub Pages.
3. Empacota a pasta `matrix-rodas-e-pneus`.
4. Publica no GitHub Pages.

O `path: matrix-rodas-e-pneus` indica que apenas essa pasta é publicada.

---

# Como alterar o site

## Alterar texto

Edite `index.html`.

Exemplos:

- Título hero: bloco `<h1 class="hero-heading">`.
- Serviços: cards dentro de `#ofertas`.
- Avaliações: cards dentro de `.reviews-grid`.
- Endereço: seção `#localizacao`.
- Rodapé: `<footer>`.

## Alterar fotos

Troque o arquivo dentro de `assets/` ou altere o caminho `src` no HTML.

## Alterar serviço do modal

Edite `serviceCatalog` no `script.js`.

## Alterar cores

Edite `style.css`.

Para tema claro, procure a regra normal.

Para tema escuro, procure:

```css
body.dark-mode ...
```

## Alterar tamanho/responsividade

Edite as regras `@media` do `style.css`.

## Alterar número do WhatsApp

Hoje o número aparece em vários lugares:

- Links `https://wa.me/5562992985857`.
- `whatsappNumber` no `script.js`.
- Texto do telefone no HTML.

Ao mudar o número, revise todos esses pontos.

---

# Fluxo de funcionamento

1. O navegador abre `index.html`.
2. O HTML carrega `style.css`.
3. O navegador carrega fontes, ícones e imagens.
4. O HTML carrega `script.js`.
5. O JavaScript espera o DOM carregar.
6. O usuário pode:
   - Abrir serviços.
   - Abrir modal.
   - Trocar tema.
   - Abrir menu mobile.
   - Preencher orçamento.
   - Abrir WhatsApp.
7. O WhatsApp recebe uma mensagem pronta.

O site não salva pedidos em banco de dados.
