---
name: "Alabaster & Terracotta Tech CV"
description: "Editorial and modern design system for a senior IT professional resume, pairing warm alabaster surfaces with terracotta primary accents and crisp technical typography."
---

## Overview

Este sistema de design equilibra o rigor técnico da engenharia de software com uma estética editorial contemporânea e acolhedora. Em vez do clichê escuro com brilho neon, adota superfícies em alabastro quente, tipografia expressiva para títulos e monoespaçada para métricas e stack tecnológica, transmitindo confiança, clareza e sofisticação para recrutadores e lideranças de tecnologia.

## Colors

A paleta parte de um fundo **Soft Alabaster** (`#FAF9F7`) que reduz fadiga visual, contrastado por **Terracotta** (`#9B2F00` / `#C2410C`) para ações principais e destaques de impacto, e **Deep Olive** (`#456818`) para categorias técnicas e indicadores de disponibilidade.

```yaml
colors:
  success: "#15803D"
  light:
    primary: "#9B2F00"
    on-primary: "#FFFFFF"
    primary-container: "#C2410C"
    on-primary-container: "#FFECE7"
    secondary: "#456818"
    on-secondary: "#FFFFFF"
    secondary-container: "#C2ED8D"
    on-secondary-container: "#496D1C"
    tertiary: "#0051AF"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0069DE"
    on-tertiary-container: "#ECF0FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9F7"
    on-background: "#1A1C1B"
    surface: "#FAF9F7"
    surface-dim: "#DADAD8"
    surface-bright: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F1"
    surface-container: "#EFEEEC"
    surface-container-high: "#E9E8E6"
    surface-container-highest: "#E3E2E0"
    on-surface: "#1A1C1B"
    surface-variant: "#FFDBD0"
    on-surface-variant: "#59413A"
    outline: "#8D7168"
    outline-variant: "#E1BFB5"
    inverse-surface: "#2F3130"
    inverse-on-surface: "#F1F1EF"
    inverse-primary: "#FFB59D"
  dark:
    primary: "#FFB59D"
    on-primary: "#5D1800"
    primary-container: "#C2410C"
    on-primary-container: "#FFECE7"
    secondary: "#A9D477"
    on-secondary: "#1E3700"
    secondary-container: "#305201"
    on-secondary-container: "#9CC56A"
    tertiary: "#ADC6FF"
    on-tertiary: "#002E69"
    tertiary-container: "#0069DE"
    on-tertiary-container: "#ECF0FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E3E2E0"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383938"
    surface-container-lowest: "#0D0E0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#292A29"
    surface-container-highest: "#343534"
    on-surface: "#E3E2E0"
    surface-variant: "#59413A"
    on-surface-variant: "#E1BFB5"
    outline: "#A88A81"
    outline-variant: "#59413A"
    inverse-surface: "#E3E2E0"
    inverse-on-surface: "#2F3130"
    inverse-primary: "#AC3400"
```

## Typography

A tipografia combina **Syne** para títulos de impacto com personalidade arquitetônica, **Manrope** para leitura fluida de descrições e histórico profissional, e **JetBrains Mono** para métricas, períodos, tags de tecnologia e código.

```yaml
typography:
  display-lg:
    fontFamily: "Syne"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Syne"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Syne"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Syne"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
```

## Layout & Spacing

O layout adota um grid responsivo de largura máxima controlada (`1160px` centralizado) com ritmo modular baseado em múltiplos de `4px` e `8px`. No desktop, a grade combina seções Bento assimétricas no topo com listas estruturadas para experiência e projetos.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 32px
```

## Elevation & Depth

A hierarquia visual usa **camadas tonais** (`surface` → `surface-container-lowest` / `surface-container-low`) combinadas com bordas finas de `1px` (`outline-variant`) e sombras ambientes suaves apenas em cartões interativos durante o hover. O cabeçalho fixo utiliza leve translucidez com `backdrop-blur` para manter contexto durante a rolagem.

## Shapes

Os cantos arredondados equilibram precisão técnica e suavidade: `12px` (`md`) para cartões de projeto e experiência, `8px` (`DEFAULT`) para botões e controles de filtro, e `9999px` (`full`) para badges de tecnologia e status.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

As micro-interações são rápidas e precisas, usando exclusivamente `transform`, `opacity` e cores. Cartões respondem ao hover com elevação sutil (`-translate-y-0.5`), filtros de categoria alternam suavemente e detalhes de experiência expandem sob demanda.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

O texto é escrito em **Português (pt-BR)** com tom direto, técnico e orientado a resultados. Verbos de ação conduzem os botões (`Copiar e-mail`, `Ver projetos`, `Baixar resumo`), métricas numéricas usam `tabular-nums`, e cargos/experiências destacam impacto mensurável em vez de listas genéricas de tarefas.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
