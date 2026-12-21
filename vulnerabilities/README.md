# Vulnerabilidades

Esta carpeta alimenta el buscador de `/vulnerabilities`. Cada archivo `.md` es una
entrada y el nombre del archivo es su identificador, por ejemplo
`CVE-2018-4878.md`, que queda disponible en `/vulnerabilities/CVE-2018-4878`.
Este `README.md` no se muestra en el buscador.

## Estructura obligatoria

Todos los archivos `.md` deben seguir esta estructura: un bloque de front matter
con los metadatos y, en el cuerpo, las secciones que se indican más abajo en ese
orden.

```md
---
title: Título breve de la vulnerabilidad
severity: high
vectorstring: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H
cvss: 9.8
published: 2021-12-10
updated: 2021-12-15
tags: [producto, tipo, rce]
description: Resumen corto opcional para la tarjeta
---

# CVE-XXXX-XXXX

## Descripción

Qué es la vulnerabilidad, producto y versiones afectadas, causa raíz.

## Explotación

Cómo se explota: vector de ataque, requisitos, condiciones y efecto. Incluye el
vector CVSS si aporta contexto.

## Estado de madurez

Uno de: `Exploit`, `Prueba de Concepto` o `Indeterminado`. Explica brevemente
por qué se le asigna ese estado.

## Incidentes

- Organizaciones afectadas:
- Rubros afectados:
- Otros incidentes relevantes:

## PoC / Exploit

Debe incluir la PoC o el exploit (código en bloque o enlace directo). Si el
estado de madurez es `Indeterminado` porque no hay PoC público, indícalo de
forma explícita aquí.

## Remediación

Parche, versión corregida, mitigaciones y configuración recomendada.

## Referencias

- [Fuente oficial](https://example.com)
- [Análisis o aviso adicional](https://example.com)
```

### Front matter

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `title` | Sí | Título visible en la tarjeta y la página. Si falta, se usa el primer `# Título` y, si tampoco existe, el nombre del archivo. |
| `severity` | Sí | `critical`, `high`, `medium` o `low`. Si falta, se deriva de `cvss`. |
| `vectorstring` | Sí | Vector CVSS, por ejemplo `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H`. |
| `cvss` | Sí | Puntaje numérico entre `0.0` y `10.0`; se muestra junto a la severidad. |
| `published` | Sí | Fecha de publicación en formato `YYYY-MM-DD`; se muestra en la tarjeta y se usa para ordenar. |
| `updated` | Sí | Fecha de la última actualización del archivo en formato `YYYY-MM-DD`. Actualízala cada vez que edites la entrada. |
| `tags` | Recomendado | Lista `[a, b]` o valores separados por coma. |
| `description` | Opcional | Resumen mostrado en la tarjeta; si falta, se usa el primer párrafo del cuerpo. |

### Secciones del cuerpo

Todas son obligatorias y deben aparecer con encabezado `##` en el orden indicado:

1. **Descripción**: qué es la vulnerabilidad, producto y versiones afectadas, causa raíz.
2. **Explotación**: cómo se explota, requisitos y efecto.
3. **Estado de madurez**: exactamente uno de `Exploit`, `Prueba de Concepto` o `Indeterminado`, con una justificación breve.
4. **Incidentes**: organizaciones afectadas, rubros afectados y otros incidentes relevantes.
5. **PoC / Exploit**: debe incluir la PoC o el exploit (código o enlace). Si no hay PoC público, indicarlo explícitamente.
6. **Remediación**: parche, versión corregida, mitigaciones y configuración recomendada.
7. **Referencias**: enlaces a avisos oficiales, análisis y fuentes.

### Formato del cuerpo

El cuerpo admite encabezados, párrafos, listas, citas, código, enlaces, énfasis y
separadores. El HTML crudo se escapa y los enlaces solo aceptan `https:`,
`mailto:` o rutas internas.
