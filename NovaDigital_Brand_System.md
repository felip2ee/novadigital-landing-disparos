# NOVADIGITAL — BRAND SYSTEM
## Design System para Produtos Digitais, Dashboards e Sistemas

**Versão:** 1.0  
**Marca:** NovaDigital  
**Aplicação principal:** sistemas web, SaaS, dashboards, ERPs, CRMs, plataformas operacionais e produtos digitais desenvolvidos pela NovaDigital.

---

# 1. ESSÊNCIA DA MARCA

A NovaDigital é uma consultoria e empresa de desenvolvimento tecnológico focada em construir soluções sob medida para empresas.

A marca deve transmitir:

- tecnologia
- precisão
- sofisticação
- clareza
- inteligência
- confiança
- contemporaneidade
- organização
- performance

A Nova não deve ter aparência de:

- agência de marketing genérica
- template de Canva
- dashboard SaaS genérico
- interface excessivamente colorida
- sistema governamental antiquado
- software corporativo pesado
- layout futurista exagerado
- estética "IA neon"
- cyberpunk
- glassmorphism excessivo

A filosofia visual central é:

> **Tecnologia sofisticada não precisa parecer complicada.**

Todo produto Nova deve parecer simples, preciso, confiável e extremamente bem organizado.

---

# 2. PRINCÍPIOS DE DESIGN

## 2.1 Clareza primeiro

A interface deve permitir que o usuário entenda rapidamente:

1. onde está;
2. o que está acontecendo;
3. o que precisa de atenção;
4. qual é a próxima ação.

Nunca sacrificar legibilidade por estética.

---

## 2.2 Minimalismo funcional

Minimalismo na Nova não significa ausência de informação.

Significa:

- retirar ruído visual;
- organizar hierarquia;
- utilizar espaço em branco;
- limitar cores;
- priorizar conteúdo;
- tornar ações óbvias.

---

## 2.3 Tecnologia premium

O design deve remeter mais a:

- Linear
- Stripe
- Vercel
- Notion
- Apple
- interfaces editoriais contemporâneas

do que a sistemas administrativos tradicionais.

---

## 2.4 Dados como protagonistas

Em dashboards e ERPs, os dados são parte da identidade visual.

KPIs, números, gráficos e indicadores devem receber tratamento editorial forte.

Exemplo:

```text
12.482
APOIADORES CADASTRADOS

+8,4%
nos últimos 7 dias
```

O número deve ter mais peso visual que o rótulo.

---

## 2.5 Uma cor de destaque

A Nova trabalha predominantemente com:

- branco;
- preto;
- cinzas;
- azul Nova.

O azul deve funcionar como **assinatura**, não como preenchimento indiscriminado da tela.

---

# 3. PALETA DE CORES

## 3.1 Cores principais

### Nova Blue

```css
--nova-blue: #2563EB;
```

Uso:

- CTA principal;
- links;
- elemento de assinatura;
- seleção ativa;
- highlights;
- gráficos principais;
- indicadores de informação;
- pequenos elementos de marca.

Evitar grandes superfícies completamente azuis.

---

### Nova Black

```css
--nova-black: #111111;
```

Uso:

- títulos;
- texto principal;
- botões escuros;
- elementos de alto contraste.

---

### Pure White

```css
--nova-white: #FFFFFF;
```

Uso:

- superfícies;
- cards;
- modais;
- áreas principais.

---

### Nova Off White

```css
--nova-off-white: #F7F7F5;
```

Uso:

- background geral;
- áreas secundárias;
- separação de seções.

---

# 4. ESCALA NEUTRA

```css
--gray-25:  #FCFCFB;
--gray-50:  #F8F8F7;
--gray-100: #F1F1EF;
--gray-200: #E8E8E5;
--gray-300: #D6D6D2;
--gray-400: #AFAFAA;
--gray-500: #858580;
--gray-600: #666661;
--gray-700: #454542;
--gray-800: #292927;
--gray-900: #171716;
--gray-950: #0D0D0C;
```

---

# 5. CORES SEMÂNTICAS

As cores semânticas devem ser usadas apenas para comunicar significado.

## Sucesso

```css
--success-50:  #ECFDF3;
--success-500: #16A34A;
--success-700: #15803D;
```

Usos:

- concluído;
- confirmado;
- ativo;
- sincronizado;
- crescimento positivo.

---

## Atenção

```css
--warning-50:  #FFF8E6;
--warning-500: #F59E0B;
--warning-700: #B45309;
```

Usos:

- pendência;
- prazo;
- informação incompleta;
- atenção operacional.

---

## Erro

```css
--danger-50:  #FEF2F2;
--danger-500: #DC2626;
--danger-700: #B91C1C;
```

Usos:

- erro;
- bloqueio;
- exclusão;
- falha;
- situação crítica.

---

## Informação

```css
--info-50:  #EFF6FF;
--info-500: #2563EB;
--info-700: #1D4ED8;
```

---

# 6. DISTRIBUIÇÃO DE COR RECOMENDADA

Em uma tela padrão:

```text
70–80%  branco / off-white
15–20%  preto / cinzas
 5–10%  azul Nova e cores semânticas
```

O sistema nunca deve parecer "azul".

Ele deve parecer **branco, preto e tecnológico**, com azul como assinatura.

---

# 7. TIPOGRAFIA

## 7.1 Fonte principal

Preferência:

```text
Inter
```

Por quê:

- excelente legibilidade;
- otimizada para interfaces;
- grande disponibilidade;
- boa leitura em números;
- neutralidade contemporânea.

Importação recomendada:

```css
font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

---

## 7.2 Alternativas premium

Quando disponíveis:

- Geist
- Neue Montreal
- Helvetica Now
- Neue Haas Grotesk
- Söhne

Para software web público, preferir **Inter** ou **Geist**.

---

# 8. ESCALA TIPOGRÁFICA

## Display

```css
font-size: 48px;
line-height: 1.05;
font-weight: 600;
letter-spacing: -0.035em;
```

Uso:

- páginas institucionais;
- telas vazias especiais;
- onboarding.

---

## H1

```css
font-size: 32px;
line-height: 1.15;
font-weight: 600;
letter-spacing: -0.025em;
```

---

## H2

```css
font-size: 24px;
line-height: 1.2;
font-weight: 600;
letter-spacing: -0.02em;
```

---

## H3

```css
font-size: 18px;
line-height: 1.3;
font-weight: 600;
letter-spacing: -0.01em;
```

---

## Body Large

```css
font-size: 16px;
line-height: 1.55;
font-weight: 400;
```

---

## Body

```css
font-size: 14px;
line-height: 1.5;
font-weight: 400;
```

---

## Small

```css
font-size: 12px;
line-height: 1.4;
font-weight: 500;
```

---

## Label

```css
font-size: 11px;
line-height: 1.3;
font-weight: 600;
letter-spacing: 0.06em;
text-transform: uppercase;
```

Usar com moderação.

---

# 9. NÚMEROS E KPIs

KPIs devem utilizar:

```css
font-variant-numeric: tabular-nums;
```

Recomendação:

```css
font-size: 32px;
font-weight: 600;
letter-spacing: -0.03em;
```

Nunca transformar KPI em um card exageradamente decorativo.

Modelo:

```text
APOIADORES

12.482
+8,4% nos últimos 7 dias
```

---

# 10. PESOS TIPOGRÁFICOS

Utilizar principalmente:

```text
400 — Regular
500 — Medium
600 — Semibold
```

Evitar:

```text
700+
```

em grandes quantidades.

A Nova deve parecer refinada, não pesada.

---

# 11. GRID

Desktop padrão:

```text
12 colunas
max-width: 1600px
```

Padding da aplicação:

```text
Desktop: 32px
Tablet:  24px
Mobile:  16px
```

Gap:

```text
24px
```

---

# 12. ESCALA DE ESPAÇAMENTO

Base:

```text
4px
```

Tokens:

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
```

Regra:

> Quando houver dúvida entre adicionar um elemento ou aumentar o espaço em branco, aumente o espaço em branco.

---

# 13. BORDER RADIUS

A Nova utiliza cantos discretamente arredondados.

```css
--radius-sm: 6px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
```

Padrão recomendado:

```text
Botões: 8px
Inputs: 8px
Cards: 12px
Modais: 16px
```

Evitar aparência excessivamente "fofa" ou arredondada.

Não utilizar radius de 24–40px em toda a interface.

---

# 14. BORDAS

Cor padrão:

```css
border: 1px solid #E8E8E5;
```

Bordas são preferíveis a sombras.

---

# 15. SOMBRAS

Sombras devem ser muito discretas.

```css
--shadow-sm:
0 1px 2px rgba(0,0,0,.04);

--shadow-md:
0 8px 30px rgba(0,0,0,.06);
```

Regra:

> Cards normais usam borda.  
> Elementos flutuantes usam sombra.

Exemplos de elementos flutuantes:

- dropdown;
- modal;
- command palette;
- toast;
- popover.

---

# 16. BACKGROUND

Background principal:

```css
background: #F7F7F5;
```

Cards:

```css
background: #FFFFFF;
```

Em algumas páginas, background totalmente branco também é permitido.

---

# 17. SIDEBAR

A sidebar deve parecer estrutural, não decorativa.

Recomendação:

```text
largura expandida: 248px
largura recolhida: 72px
```

Background:

```css
#FFFFFF
```

Separador:

```css
border-right: 1px solid #E8E8E5;
```

Item padrão:

```text
altura: 40px
radius: 8px
```

Item ativo:

```css
background: #F1F1EF;
color: #111111;
```

Pode utilizar um pequeno detalhe azul como indicador.

Evitar sidebar inteira azul.

---

# 18. TOPBAR

Altura recomendada:

```text
64px
```

Pode conter:

- breadcrumb;
- busca;
- command palette;
- notificações;
- contexto atual;
- perfil;
- ações globais.

A topbar nunca deve competir visualmente com o conteúdo.

---

# 19. CARDS

Card padrão:

```css
background: #FFFFFF;
border: 1px solid #E8E8E5;
border-radius: 12px;
padding: 20px;
```

Cards devem servir para agrupamento, não para transformar toda informação em "caixinhas".

Evitar:

```text
card dentro de card dentro de card
```

---

# 20. KPI CARDS

Estrutura:

```text
LABEL

VALOR

variação / contexto
```

Exemplo:

```text
NOVOS APOIADORES

384

↑ 12,6% vs. período anterior
```

Hierarquia:

1. valor;
2. label;
3. comparação.

---

# 21. BOTÕES

## Primary

```css
background: #111111;
color: #FFFFFF;
border-radius: 8px;
```

Uso:

- ação principal da página.

---

## Nova Accent

```css
background: #2563EB;
color: #FFFFFF;
```

Usar quando o CTA representa:

- criação;
- ativação;
- início de fluxo;
- ação importante relacionada ao produto.

Não utilizar diversos botões azuis simultaneamente.

---

## Secondary

```css
background: #FFFFFF;
color: #111111;
border: 1px solid #D6D6D2;
```

---

## Ghost

Sem background.

Uso:

- ações secundárias;
- menus;
- filtros leves.

---

## Danger

Usar apenas para ações destrutivas.

```css
color: #DC2626;
```

---

# 22. INPUTS

Altura padrão:

```text
40px
```

Campos importantes ou touch/mobile:

```text
44–48px
```

Estilo:

```css
background: #FFFFFF;
border: 1px solid #D6D6D2;
border-radius: 8px;
```

Focus:

```css
border-color: #2563EB;
box-shadow: 0 0 0 3px rgba(37,99,235,.10);
```

Nunca utilizar glow forte.

---

# 23. SELECTS E DROPDOWNS

Seguem o mesmo padrão dos inputs.

Dropdown:

```css
background: #FFFFFF;
border: 1px solid #E8E8E5;
border-radius: 10px;
box-shadow: 0 12px 32px rgba(0,0,0,.08);
```

---

# 24. TABELAS

Tabelas são elementos centrais em sistemas Nova.

Características:

- fundo branco;
- sem linhas verticais;
- divisórias horizontais sutis;
- cabeçalho discreto;
- boa densidade;
- hover leve;
- seleção clara;
- números alinhados corretamente.

Header:

```css
font-size: 12px;
font-weight: 500;
color: #666661;
```

Linha:

```text
48–56px
```

Divisor:

```css
border-bottom: 1px solid #F1F1EF;
```

Hover:

```css
background: #FCFCFB;
```

---

# 25. STATUS CHIPS

Exemplo:

```text
● Ativo
● Pendente
● Bloqueado
● Concluído
```

Preferir chips leves.

Evitar cápsulas extremamente saturadas.

Exemplo sucesso:

```css
background: #ECFDF3;
color: #15803D;
```

---

# 26. ÍCONES

Preferência:

```text
Lucide Icons
```

ou equivalente com traço minimalista.

Padrões:

```text
16px — inline
18px — menu
20px — botões importantes
24px — contextos especiais
```

Stroke:

```text
1.5–2px
```

Não misturar famílias de ícones.

Evitar emojis na interface administrativa.

---

# 27. GRÁFICOS

Os gráficos devem seguir a estética editorial da Nova.

## Regra principal

O gráfico não deve ser um arco-íris.

Prioridade:

1. azul Nova;
2. preto;
3. cinzas;
4. cores semânticas somente quando necessárias.

---

## Grid

Linhas:

```css
#F1F1EF
```

---

## Labels

```css
#666661
```

---

## Tooltip

```css
background: #111111;
color: #FFFFFF;
border-radius: 8px;
```

---

# 28. VISUALIZAÇÕES RECOMENDADAS

Preferir:

- line chart;
- bar chart;
- area chart leve;
- donut somente para distribuições simples;
- progress bar;
- ranking horizontal;
- heatmap quando realmente útil.

Evitar:

- gráficos 3D;
- gauges gigantes;
- velocímetros;
- excesso de donut charts.

---

# 29. NAVEGAÇÃO E HIERARQUIA

Uma página deve seguir aproximadamente:

```text
Breadcrumb opcional

Título
Descrição curta                    Ação principal

Filtros / ações contextuais

KPIs

Conteúdo principal

Conteúdo secundário
```

---

# 30. DENSIDADE

A Nova deve equilibrar:

```text
premium + operacional
```

Não criar telas vazias demais quando o contexto exigir muitos dados.

Não criar telas congestionadas.

Usar hierarquia tipográfica e espaçamento para organizar informação.

---

# 31. EMPTY STATES

Um empty state deve explicar:

1. o que está vazio;
2. por que isso acontece;
3. qual ação resolve.

Exemplo:

```text
Nenhum apoiador cadastrado

Cadastre apoiadores manualmente ou compartilhe
uma campanha de captação.

[ Criar campanha ]
```

Evitar ilustrações genéricas.

---

# 32. LOADING STATES

Preferir:

- skeleton;
- progress discreto;
- estado localizado.

Evitar loaders enormes ocupando toda a tela.

---

# 33. TOASTS

Posição:

```text
top-right
```

ou

```text
bottom-right
```

Estrutura:

```text
Título curto
Descrição opcional
```

Duração:

```text
3–5 segundos
```

Erros críticos podem persistir.

---

# 34. MODAIS

Usar apenas quando a ação realmente exige interrupção.

Preferir:

```text
drawer lateral
```

para detalhes de:

- pessoas;
- usuários;
- registros;
- campanhas;
- histórico.

Modal deve ser reservado para:

- confirmação;
- ação curta;
- alerta;
- pequeno formulário.

---

# 35. DRAWERS

Para ERPs da Nova, drawers são altamente recomendados.

Exemplo:

Ao clicar em um apoiador:

```text
┌───────────────────────────────┐
│ João da Silva            ×    │
│                               │
│ Telefone                      │
│ Cidade                        │
│ Origem                        │
│ Responsável                   │
│ Tags                          │
│                               │
│ Atividade recente             │
│ Timeline                      │
│                               │
└───────────────────────────────┘
```

Isso mantém o usuário no contexto da tela.

---

# 36. COMMAND PALETTE

Em sistemas administrativos avançados, oferecer:

```text
Ctrl + K
```

Ações possíveis:

- buscar pessoa;
- abrir campanha;
- criar cadastro;
- navegar;
- executar ação rápida.

Esse recurso reforça a sensação de software premium.

---

# 37. BUSCA GLOBAL

A busca deve ser visível e rápida.

Pode buscar por:

- nome;
- telefone;
- campanha;
- líder;
- multiplicador;
- cidade;
- tag;
- código interno.

---

# 38. RESPONSIVIDADE

Breakpoints recomendados:

```css
sm: 640px;
md: 768px;
lg: 1024px;
xl: 1280px;
2xl: 1536px;
```

---

# 39. MOBILE

Mobile não deve ser apenas desktop comprimido.

Transformações:

```text
sidebar      → bottom nav ou drawer
tabela       → cards/lista
painel duplo → stack vertical
filtros      → drawer
ações        → menu contextual
```

---

# 40. ACESSIBILIDADE

Obrigatório:

- contraste AA;
- navegação por teclado;
- foco visível;
- labels em formulários;
- atributos ARIA quando necessários;
- ícone nunca como única forma de comunicar estado crítico;
- áreas clicáveis ≥ 40px.

---

# 41. MICROINTERAÇÕES

A Nova usa movimento discreto.

Duração:

```text
120–220ms
```

Easing:

```css
cubic-bezier(.2,.8,.2,1)
```

Aplicações:

- hover;
- abertura de menu;
- drawer;
- modal;
- mudança de aba;
- feedback de botão.

Evitar animações chamativas.

---

# 42. LOGO

A logo da Nova deve aparecer de forma limpa.

Usos recomendados:

### Header claro

Logo:

```text
preto + azul
```

### Header escuro

Logo:

```text
branco + azul
```

### Monocromático

Permitido:

```text
preto
branco
```

Não adicionar:

- sombras;
- gradientes;
- glow;
- efeitos 3D;
- contornos;
- deformações.

---

# 43. ASSINATURA NOVA

O pequeno quadrado azul pode funcionar como elemento proprietário da marca.

Aplicações:

- marcador de seção;
- bullet;
- indicador de página;
- detalhe em carregamento;
- destaque de métrica;
- avatar abstrato;
- favicon;
- assinatura em login.

Exemplo:

```text
■ NOVADIGITAL
```

Não repetir o quadrado em excesso.

---

# 44. FOTOGRAFIA

Quando houver fotografia:

- realista;
- luz natural;
- enquadramento editorial;
- pessoas reais;
- ambiente profissional;
- baixa saturação.

Evitar:

- imagens stock genéricas;
- pessoas apontando para gráficos;
- hologramas;
- circuitos digitais falsos;
- mãos tocando telas futuristas.

---

# 45. LINGUAGEM

Tom da interface:

- direto;
- profissional;
- humano;
- simples;
- preciso.

Preferir:

```text
Criar campanha
Adicionar apoiador
Exportar lista
Salvar alterações
Ver detalhes
```

Evitar:

```text
Proceder
Efetuar cadastro
Operacionalizar
Realizar inclusão
```

---

# 46. PADRÃO DE DASHBOARD NOVA

Estrutura sugerida:

```text
┌──────────────────────────────────────────────────────────────┐
│ Sidebar │ Dashboard                         [ + Nova ação ]  │
│         │ Visão geral da operação                           │
│         │                                                    │
│         │ 12.482        384          72,4%        83         │
│         │ Apoiadores    Novos hoje   Engajamento  Líderes    │
│         │                                                    │
│         │ ┌─────────────────────┐ ┌───────────────────────┐ │
│         │ │ Evolução da base    │ │ Origem dos cadastros  │ │
│         │ │                     │ │                       │ │
│         │ └─────────────────────┘ └───────────────────────┘ │
│         │                                                    │
│         │ Atividade recente                                 │
│         │ ───────────────────────────────────────────────── │
│         │ ...                                                │
└──────────────────────────────────────────────────────────────┘
```

---

# 47. DESIGN PARA O SISTEMA ELEITORAL

O sistema eleitoral desenvolvido pela Nova deve seguir o Brand System Nova, mas a **identidade da campanha do cliente não deve substituir a identidade estrutural do software**.

A camada de produto deve permanecer Nova:

```text
branco
preto
cinza
azul Nova
```

A campanha poderá possuir identidade visual própria em pontos específicos.

---

# 48. CAMADA CUSTOMIZÁVEL DA CAMPANHA

Permitido customizar:

```text
logo da campanha
nome da campanha
foto do candidato
cor de identificação
imagem de capa
favicon opcional
```

A cor da campanha pode aparecer em:

- avatar;
- pequeno badge;
- gráfico específico;
- capa;
- detalhes do perfil.

Não aplicar a cor da campanha em toda a aplicação.

---

# 49. HIERARQUIA ELEITORAL

Para representar:

```text
Administrador
   ↓
Coordenador
   ↓
Líder
   ↓
Multiplicador
   ↓
Apoiador
```

Evitar organogramas corporativos pesados.

Preferir:

- tree view;
- cards hierárquicos;
- listas expansíveis;
- breadcrumb de hierarquia.

Exemplo:

```text
Campanha
/
Carlos — Coordenador
/
Marcos — Líder
/
Ana — Multiplicadora
```

---

# 50. PERFIL DE PESSOA

Uma pessoa deve ter uma visão 360º.

Estrutura recomendada:

```text
João da Silva
Apoiador

[ Telefone ] [ Cidade ] [ Origem ]

Responsável
Marcos Silva

Campanhas
3

Status
Ativo

────────────────────

Timeline

14 AGO
Cadastro realizado

12 AGO
Participou do Evento X

09 AGO
Contato realizado
```

---

# 51. CAMPANHAS DE CAPTAÇÃO

Cada campanha deve possuir um header claro:

```text
Evento Mulheres 2026

Ativa

01 AGO — 31 AGO

[ Abrir formulário ] [ Copiar link ] [ ⋯ ]
```

KPIs:

```text
Cadastros
Conversão
Cadastros hoje
Origem
Responsáveis
```

---

# 52. MAPAS

Quando houver GPS:

- mapa deve ser funcional;
- utilizar pontos discretos;
- evitar pins gigantes;
- clusters quando houver volume;
- permitir filtros.

O mapa não deve dominar o produto sem necessidade.

---

# 53. FORMULÁRIOS PÚBLICOS

Formulários de captação podem possuir mais identidade da campanha.

Estrutura:

```text
logo da campanha

Título
Descrição

campos

CTA

rodapé:
Tecnologia NovaDigital
```

O formulário deve continuar:

- clean;
- rápido;
- mobile-first;
- extremamente simples.

---

# 54. LOGIN

Tela recomendada:

```text
50% identidade
50% login
```

ou layout minimalista centralizado.

Exemplo:

```text
NOVADIGITAL ■

Acesse sua conta

Email
Senha

[ Entrar ]

────────────────

Sistema de gestão eleitoral
desenvolvido pela NovaDigital
```

Evitar telas de login com ilustrações genéricas.

---

# 55. DARK MODE

Pode existir, mas não é obrigatório na primeira versão.

Tokens iniciais:

```css
--dark-bg: #0D0D0C;
--dark-surface: #171716;
--dark-border: #292927;
--dark-text: #F8F8F7;
--dark-muted: #AFAFAA;
```

O azul Nova permanece.

---

# 56. DESIGN TOKENS COMPLETOS

```css
:root {
  /* Brand */
  --nova-blue: #2563EB;
  --nova-black: #111111;
  --nova-white: #FFFFFF;
  --nova-off-white: #F7F7F5;

  /* Gray */
  --gray-25: #FCFCFB;
  --gray-50: #F8F8F7;
  --gray-100: #F1F1EF;
  --gray-200: #E8E8E5;
  --gray-300: #D6D6D2;
  --gray-400: #AFAFAA;
  --gray-500: #858580;
  --gray-600: #666661;
  --gray-700: #454542;
  --gray-800: #292927;
  --gray-900: #171716;
  --gray-950: #0D0D0C;

  /* Semantic */
  --success: #16A34A;
  --warning: #F59E0B;
  --danger: #DC2626;
  --info: #2563EB;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;

  /* Borders */
  --border-default: #E8E8E5;
  --border-strong: #D6D6D2;

  /* Shadow */
  --shadow-sm: 0 1px 2px rgba(0,0,0,.04);
  --shadow-md: 0 8px 30px rgba(0,0,0,.06);

  /* Motion */
  --transition-fast: 120ms;
  --transition-default: 180ms;
  --transition-slow: 220ms;
}
```

---

# 57. TOKENS PARA TAILWIND

Referência conceitual:

```js
theme: {
  extend: {
    colors: {
      nova: {
        blue: "#2563EB",
        black: "#111111",
        white: "#FFFFFF",
        bg: "#F7F7F5"
      }
    },
    borderRadius: {
      sm: "6px",
      md: "8px",
      lg: "12px",
      xl: "16px"
    }
  }
}
```

---

# 58. BIBLIOTECA DE COMPONENTES RECOMENDADA

Se o projeto utilizar React:

```text
React / Next.js
Tailwind CSS
shadcn/ui
Radix UI
Lucide Icons
Recharts
TanStack Table
TanStack Query
```

A biblioteca não define o visual.

Os componentes devem ser adaptados aos tokens Nova.

Não utilizar shadcn/ui "puro" sem customização.

---

# 59. COMPONENTES BASE

O Design System Nova deve possuir:

### Navegação

- Sidebar
- SidebarItem
- Topbar
- Breadcrumb
- Tabs
- CommandMenu

### Inputs

- Input
- Textarea
- Select
- Combobox
- Checkbox
- Radio
- Switch
- DatePicker
- PhoneInput
- SearchInput

### Ações

- Button
- IconButton
- DropdownMenu
- ContextMenu

### Dados

- Card
- KPI
- Table
- DataGrid
- Badge
- Status
- Progress
- Chart
- Timeline

### Feedback

- Alert
- Toast
- Skeleton
- EmptyState
- Tooltip

### Overlay

- Modal
- Drawer
- Popover

---

# 60. PADRÃO DE ÍCONES + TEXTO

Preferir:

```text
[ícone] Exportar
```

em vez de:

```text
[ícone]
```

quando a ação não for universalmente óbvia.

---

# 61. FILTROS

Filtros devem ser simples.

Exemplo:

```text
[ Período ▾ ] [ Cidade ▾ ] [ Responsável ▾ ] [ Status ▾ ]

                                        Limpar filtros
```

Filtros avançados podem ficar em drawer.

---

# 62. PAGINAÇÃO

Preferir:

```text
1–50 de 12.482

‹  1  2  3  ...  250  ›
```

Para listas operacionais também é permitido infinite scroll, desde que não prejudique busca e controle.

---

# 63. AÇÕES EM MASSA

Quando registros forem selecionados:

```text
3 selecionados

[ Adicionar tag ]
[ Alterar responsável ]
[ Exportar ]
[ ⋯ ]
```

A barra de ações deve surgir de forma contextual.

---

# 64. CONFIRMAÇÕES

Excluir:

```text
Excluir apoiador?

Esta ação não poderá ser desfeita.

[ Cancelar ] [ Excluir ]
```

Nunca utilizar:

```text
Tem certeza?
```

sem explicar o que acontecerá.

---

# 65. AUDITORIA

Sistemas Nova devem, quando aplicável, registrar:

```text
quem
fez o quê
em qual registro
quando
de onde
```

A visualização deve utilizar timeline limpa.

---

# 66. MICROCOPY

Bom:

```text
Telefone já cadastrado.
Encontramos uma pessoa com este número.
```

Ruim:

```text
Erro 422: duplicate entry.
```

Detalhes técnicos devem ficar em logs, não na interface comum.

---

# 67. FORMATO DE DATAS

Brasil:

```text
14 ago 2026
```

Com horário:

```text
14 ago 2026 · 16:42
```

Evitar:

```text
14/08/26 16:42:32
```

exceto em logs técnicos.

---

# 68. TELEFONE

Visual:

```text
(63) 99999-9999
```

Banco:

```text
5563999999999
```

---

# 69. CPF

Se utilizado:

```text
000.000.000-00
```

Não exibir CPF completo em listas quando não houver necessidade.

---

# 70. CÓPIA DE SEGURANÇA VISUAL

Informações sensíveis não devem depender apenas de cor.

Exemplo:

```text
● Falhou
```

e não somente um ponto vermelho.

---

# 71. EXPERIÊNCIA DE SOFTWARE NOVA

Ao usar um produto Nova, o usuário deve sentir:

```text
"Eu sei exatamente onde estou."

"Isso parece rápido."

"Isso parece organizado."

"Eu consigo confiar nesses dados."

"Não parece um sistema improvisado."

"Foi feito para a minha operação."
```

---

# 72. O QUE NÃO FAZER

## Nunca

- usar gradientes neon;
- encher a interface de azul;
- utilizar 5+ cores semânticas na mesma tela;
- usar sombra pesada;
- usar borda escura em todos os elementos;
- exagerar no border-radius;
- colocar ícones dentro de bolinhas sem necessidade;
- utilizar emojis como UI;
- utilizar fontes decorativas;
- utilizar títulos todos em uppercase;
- colocar gráficos apenas para preencher espaço;
- misturar diferentes estilos de ícones;
- criar dezenas de cards pequenos;
- usar fundos com padrões tecnológicos;
- usar circuitos, partículas ou hologramas;
- usar glassmorphism como linguagem principal.

---

# 73. CHECKLIST DE QUALIDADE VISUAL

Antes de considerar uma tela pronta:

- [ ] Existe uma única ação principal clara?
- [ ] A hierarquia visual está evidente?
- [ ] Há espaço em branco suficiente?
- [ ] O azul está sendo usado como destaque e não como preenchimento?
- [ ] Os dados mais importantes aparecem primeiro?
- [ ] A tela continua compreensível sem cores?
- [ ] Há poucos tipos de border radius?
- [ ] Os ícones pertencem à mesma família?
- [ ] Os textos estão objetivos?
- [ ] Os estados de loading, erro e vazio foram definidos?
- [ ] A tela funciona em mobile?
- [ ] O contraste atende acessibilidade?
- [ ] O design parece um produto próprio, e não um template?
- [ ] A interface parece coerente com outras telas Nova?

---

# 74. INSTRUÇÃO PARA AGENTES DE IA

Ao gerar novas telas para este projeto, siga estas regras:

```text
Você está desenvolvendo um produto da NovaDigital.

A interface deve ser premium, minimalista, editorial e extremamente funcional.

Use fundo branco ou off-white, texto preto e cinzas neutros.
Utilize o azul #2563EB somente como cor de assinatura, CTA ou estado ativo.

Use Inter ou Geist.

Prefira bordas sutis a sombras.
Cards usam radius de aproximadamente 12px.
Inputs e botões usam radius de aproximadamente 8px.

Não use gradientes, glassmorphism, neon, ilustrações genéricas ou estética futurista clichê.

Evite excesso de cards.

KPIs e dados são protagonistas.

Use Lucide Icons.

Construa layouts com bastante respiro, alinhamento rigoroso e hierarquia tipográfica forte.

A referência estética deve ficar próxima de Linear, Stripe, Vercel e produtos SaaS premium contemporâneos, sem copiar nenhuma dessas marcas.

O sistema deve parecer desenvolvido especificamente para a operação do cliente pela NovaDigital.

Em dashboards administrativos, priorize eficiência operacional sobre decoração.

Toda nova tela deve parecer parte do mesmo produto.
```

---

# 75. REGRA FINAL

Quando houver dúvida estética:

```text
MENOS DECORAÇÃO.
MAIS HIERARQUIA.
MAIS ESPAÇO.
MAIS CLAREZA.
```

A interface da Nova deve parecer **inevitável** — como se não houvesse uma forma mais simples e organizada de apresentar aquela informação.

---

## NOVADIGITAL

**Tecnologia construída ao redor da operação.**
