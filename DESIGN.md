---
name: Slides by Barros
description: Estúdio boutique liderado por Erica Barros — apresentações corrigidas como um exame, não decoradas como um cartaz.
colors:
  ink: "#131113"
  ink-soft: "#3a3438"
  paper: "#F6F3EF"
  paper-dim: "#EAE5DD"
  magenta: "#C0134F"
  magenta-deep: "#7E0B34"
  magenta-bright: "#E31860"
  gold: "#F2B705"
  gold-deep: "#A87C00"
  white: "#FFFFFF"
  ink-tint-body: "#D9D4CE"
  ink-tint-muted: "#C9C3BC"
  ink-tint-faint: "#9C9690"
  ink-tint-link: "#B8B2AA"
  magenta-tint-label: "#FBD9E4"
  magenta-tint-body: "#FCE3ED"
  gold-ink-text: "#4A3600"
typography:
  display:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.9rem, 8.6vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.1rem, 5.4vw, 3.7rem)"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Archivo', -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Archivo', -apple-system, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 800
    letterSpacing: "0.03em"
rounded:
  none: "0px"
  pill: "50%"
spacing:
  sm: "14px"
  md: "22px"
  lg: "44px"
  xl: "76px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "13px 22px"
---

# Design System: Slides by Barros

## Overview

**Creative North Star: "Correcção a Caneta Vermelha"**

O sistema trata cada superfície como uma página a ser avaliada, não decorada: blocos sólidos de tinta preta e magenta cortam a grelha como o traço de uma caneta de correcção, tipografia condensada extrema fala em maiúsculas de sala de reunião, e um vocabulário próprio de marcas desenhadas à mão — círculos, riscos, carimbos "REPROVADO"/"APROVADO" — pontua o discurso onde a maioria dos sites do sector usaria um mockup de laptop genérico. O dourado é reservado para uma única função: pedir uma acção. Nada flutua nem brilha; tudo assenta com uma sombra dura, como o decalque de um carimbo de borracha batido duas vezes.

Rejeitado explicitamente: gradientes tipo "SaaS", glassmorphism, blobs orgânicos decorativos, ícones 3D genéricos, fotografia de stock de escritório, e qualquer paleta com azul, roxo ou verde.

**Key Characteristics:**
- Campos de cor sólida (magenta, tinta, dourado) que cortam a grelha em vez de a preencher decorativamente
- Tipografia condensada em maiúsculas, pesos extremos (900 vs. 300), quase nunca itálico
- Motivo de correcção manuscrita: círculos, riscos, carimbos rotos-a-mão como sistema de ícones e ênfase
- Sombra dura offset (nunca soft-glow) como única linguagem de profundidade
- Placeholders de dados tratados como "espaços em branco por preencher", não como erros a esconder

## Colors

Paleta de alto contraste, três campos sólidos e dois neutros — nunca gradientes entre eles.

### Primary
- **Magenta de Correcção** (`#C0134F`): campo dominante — fundo da barra de estatísticas, cartão de liderança dos serviços, sombra do mockup do slide "mau". Nunca usado em texto de corrido sobre papel.

### Secondary
- **Dourado de Decisão** (`#F2B705`): reservado exclusivamente a chamadas para acção (botões, carimbo, blocos de destaque). Fora do CTA, o dourado não aparece — a sua raridade é o que lhe dá peso.

### Neutral
- **Tinta** (`#131113`): fundo do hero, dos serviços e do rodapé; texto principal sobre papel.
- **Papel** (`#F6F3EF`): fundo por defeito das secções neutras (trabalho, sobre, rodapé de cor).
- **Papel Sombreado** (`#EAE5DD`): fundo dos painéis "antes" e das placas de logótipo placeholder.
- **Tinta Suave** (`#3a3438`): texto secundário sobre papel.

### Tintas de texto sobre cor
Cada campo de cor sólida tem a sua própria família de tintas de texto — nunca cinzento puro sobre uma cor da marca.
- **Tinta·Corpo** (`#D9D4CE`): parágrafos de corpo sobre o campo de tinta (hero, texto dos cartões de serviço).
- **Tinta·Muted** (`#C9C3BC`): subtítulos de secção sobre tinta (introdução da secção de serviços).
- **Tinta·Faint** (`#9C9690`): notas terciárias sobre tinta (nota de WhatsApp do hero, texto do rodapé).
- **Tinta·Link** (`#B8B2AA`): ligações do rodapé sobre tinta.
- **Magenta·Label** (`#FBD9E4`): etiquetas da barra de estatísticas sobre magenta.
- **Magenta·Corpo** (`#FCE3ED`): parágrafo de corpo do cartão de liderança dos serviços sobre magenta.
- **Dourado·Texto** (`#4A3600`): único texto escuro usado sobre dourado — CTA final, telefone placeholder, cartão de serviço dourado.

### Named Rules
**A Regra do Dourado Único.** O dourado só existe em elementos accionáveis (CTA, carimbo, marcas de destaque). Um dourado decorativo é sempre um erro.

## Typography

**Display Font:** Big Shoulders Display (900, com Arial Narrow como fallback)
**Body Font:** Archivo (400–700)

**Character:** Um par de vozes deliberadamente desequilibrado — títulos gritam em maiúsculas condensadas de peso 900, o corpo de texto responde num grotesco neutro e legível. A tensão entre os dois é o ritmo da marca: alguém a corrigir, alguém a explicar.

### Hierarchy
- **Display** (900, `clamp(2.9rem, 8.6vw, 6rem)`, 0.92): título do hero — a única vez que o tamanho máximo é usado.
- **Headline** (900, `clamp(2.1rem, 5.4vw, 3.7rem)`, 0.96): títulos de secção.
- **Title** (900, `clamp(1.15rem–1.7rem)`, 1): nomes de serviços, nomes de painéis antes/depois.
- **Body** (400, 1rem–1.05rem, 1.5): parágrafos; medida máxima 66ch.
- **Label** (700–800, 0.68rem–0.85rem, maiúsculas, tracking 0.02–0.04em): etiquetas de placeholder, tags, navegação.

### Named Rules
**A Regra da Maiúscula Condensada.** Qualquer texto em Big Shoulders Display é sempre maiúsculo. O peso 900 é reservado a esta família; nunca aparece no corpo em Archivo.

### Escala de componente
Para além dos cinco papéis acima, elementos de interface pequenos (botões, etiquetas, tags, legendas, navegação, rodapé) afinam o tamanho por componente num intervalo contínuo de `0.62rem` a `1.1rem`, sempre em Archivo com peso 600–800. Trata-se da família do papel Label aplicada caso a caso para equilíbrio óptico — não são tokens novos a manter em paralelo, mas variações legítimas dentro do mesmo papel.

## Layout

Grelha de secção única (`max-width: 1280px`) com padding lateral que cresce em três saltos (20px → 40px → 56px). O hero e a maioria das secções mudam de composição num único breakpoint principal (1000px, wide) mais breakpoints locais (640px, 760px, 860px, 900px, 960px) por componente, em vez de um sistema global de grelha rígido — cada secção resolve a sua própria assimetria: o hero divide 1.05fr/0.95fr, o trabalho divide 1.3fr/1fr com o primeiro cartão a ocupar duas linhas, os serviços usam um cartão de liderança de largura total sobre uma grelha 2×2. Mais espaço acima de um título do que abaixo. Nenhuma secção usa cartões do mesmo tamanho por defeito.

## Elevation & Depth

Sistema de sombra dura, sem blur, sem glow. A profundidade não sugere luz ambiente — sugere um carimbo ou decalque físico batido sobre papel.

### Shadow Vocabulary
- **Sombra de tinta** (`box-shadow: 6px 6px 0 #131113`): cartões e botões por defeito sobre papel.
- **Sombra de tinta larga** (`box-shadow: 10px 10px 0 #131113`): cartão de liderança dos serviços, elementos de maior peso.
- **Sombra magenta** (`box-shadow: 6px 6px 0 #7E0B34`): elementos sobre papel que precisam de se ligar ao campo magenta (foto da Erica).
- **Sombra do mockup** (`box-shadow: 14px 14px 0 #C0134F`): o slide "mau" do hero — a sombra mais larga do sistema, porque é o objecto que a página mais quer que se note.

### Named Rules
**A Regra do Decalque.** Toda a sombra é dura, sem blur, com offset fixo (nunca 0,0). Nenhum elemento paira com glow suave — isso pertenceria a outro mundo visual.

## Shapes

Cantos vivos em quase tudo (`border-radius: 0`) — cartões, botões, painéis, tags. As únicas excepções são formas que são literalmente circulares por natureza: o botão flutuante de WhatsApp e os carimbos "REPROVADO"/"APROVADO". Bordas são sempre sólidas e grossas (2–3px), nunca finas nem tracejadas — excepto nos placeholders de logótipo, onde o tracejado sinaliza deliberadamente "por preencher".

## Components

### Buttons
- **Shape:** cantos vivos (0px), borda sólida de 3px na cor do texto.
- **Primary:** fundo dourado, texto tinta, sombra dura de tinta (6px 6px 0); ao hover desloca-se −3px/−3px e a sombra cresce para 9px 9px 0.
- **Ghost:** fundo transparente, borda e texto em papel, usado apenas sobre o campo de tinta do hero.
- **Sobre fundo dourado (CTA final):** o botão inverte — fundo tinta, sombra magenta-profundo — para não competir com o próprio campo dourado da secção.

### Cards / Containers
- **Corner Style:** 0px.
- **Background:** papel, tinta ou magenta, nunca transparente sobre transparente.
- **Shadow Strategy:** ver Elevation & Depth; cartões sobre papel usam sombra de tinta, o cartão de liderança usa a sombra larga.
- **Border:** 3px sólida.
- **Internal Padding:** 20–30px consoante o peso do cartão.

### Tags / Flags
- **Style:** etiqueta pequena, maiúscula, fundo dourado, borda de tinta 2px, rodada ligeiramente (−2° a −6°) como se tivesse sido colada à mão sobre a página.
- **Uso:** exclusivamente para assinalar dados em falta ("inserir dado real") ou destacar um item entre iguais ("Serviço principal").

### Navigation
- **Style:** wordmark condensado com ponto magenta; links em maiúsculas com sublinhado que entra da esquerda ao hover. Em mobile, colapsa num painel de tinta a full-screen com links em display gigante; WhatsApp fica sempre acessível numa barra fixa no fundo do ecrã.

### Carimbo (componente de assinatura)
Círculo duplo desenhado em SVG (`stroke` a 4px e 2px) com o texto rodado −14°, usado em dois estados: **REPROVADO** (cor magenta, sobre o slide mau do hero) e **APROVADO** (cor tinta, sobre o campo dourado do CTA final). É o único elemento verdadeiramente circular do sistema e a assinatura visual mais citável da marca.

## Do's and Don'ts

### Do:
- **Do** usar sombra dura com offset fixo em qualquer elemento elevado (`Xpx Xpx 0 <cor>`), nunca blur.
- **Do** reservar o dourado a elementos accionáveis ou de destaque de dados em falta.
- **Do** marcar todo o dado não confirmado como um "espaço em branco" visível (colchetes, etiqueta rodada, ou traço para preencher) em vez de o esconder ou inventar um número.
- **Do** manter títulos em Big Shoulders Display 900 e maiúsculas; corpo de texto sempre em Archivo.

### Don't:
- **Don't** introduzir azul, roxo ou verde em qualquer elemento da paleta.
- **Don't** usar glassmorphism, gradientes tipo SaaS, blobs orgânicos ou ícones 3D genéricos.
- **Don't** arredondar cantos de cartões, botões ou painéis — os cantos vivos pertencem ao mundo do formulário/carimbo.
- **Don't** inventar métricas, depoimentos ou logótipos de clientes reais; tudo o que não estiver confirmado fica como placeholder identificado.
