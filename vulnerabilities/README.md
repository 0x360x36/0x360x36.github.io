# Vulnerabilidades

Esta carpeta alimenta el buscador de `/vulnerabilities`. Cada archivo `.md` es una
entrada y el nombre del archivo es su identificador, por ejemplo
`CVE-2018-4878.md`. Este `README.md` no se muestra en el buscador.

## Front matter opcional

```md
---
title: Título de la entrada
severity: high
cvss: 7.8
published: 2018-02-06
tags: [flash, use-after-free, rce]
description: Resumen corto opcional
---
```

- `title`: si falta, se usa el primer `# Título` del Markdown y, si tampoco existe,
  el nombre del archivo.
- `severity`: `critical`, `high`, `medium` o `low`. Si falta, se deriva de `cvss`.
- `cvss`: puntaje CVSS; se muestra junto a la severidad.
- `published`: fecha mostrada en la tarjeta; se usa para ordenar.
- `tags`: lista `[a, b]` o valores separados por coma.
- `description`: resumen mostrado en la tarjeta; si falta, se usa el primer párrafo.

El cuerpo admite encabezados, párrafos, listas, citas, código, enlaces, énfasis y
separadores. El HTML crudo se escapa.
