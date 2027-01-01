# Vulnerabilidades

Esta carpeta alimenta el buscador de `/vulnerabilities`. Cada archivo `.md` es una
entrada y el nombre del archivo es su identificador, por ejemplo
`CVE-2018-4878.md`, que queda disponible en `/vulnerabilities/CVE-2018-4878`.
Este `README.md` no se muestra en el buscador.

## Instrucciones de investigación (este README como prompt para LLM)

Al crear o actualizar una entrada, investiga y redacta siguiendo estas reglas:

- **Justifica todo con fuentes enlazables.** Cada afirmación relevante (producto,
  versiones afectadas, causa raíz, puntaje/vector CVSS, estado de madurez,
  incidentes y remediación) debe respaldarse con un enlace a una fuente primaria
  o fiable: aviso del CNA/NVD, boletín del fabricante, GHSA, lista de correo,
  commit o parche, análisis técnico o registro de incidentes. No dejes
  afirmaciones sin enlace en las referencias.
- **Datos de severidad verificables.** Indica el vector string completo
  (`vectorstring`) y el puntaje (`cvss`) de la fuente que cites (NVD, CNA o
  fabricante). Si hay puntajes discrepantes entre fuentes, inclúyelos y cítalos
  en `Explotación`; `severity`/`cvss` del front matter deben corresponder al
  puntaje elegido y justificarse en el texto.
- **Exploits y PoCs.** Incluye la PoC o exploit público existente como enlaces
  directos a su origen (repositorio, gist, advisory, lista de correo). No
  inventes PoCs ni exploits, y si no existe uno público indícalo explícitamente
  en `PoC / Exploit` y asigna `Indeterminado` en `Estado de madurez`.
- **Incidentes y cadena de evidencia.** Cita fuentes para organizaciones y
  rubros afectados, registro en CISA KEV, explotación in-the-wild, campañas o
  incidentes relevantes. Si no hay evidencia pública, escribe que no consta.
- **Prohibido ejecutar PoCs o exploits localmente.** No descargues, compiles,
  ejecutes ni pruebes de ninguna forma PoCs, exploits ni código de
  vulnerabilidad para verificar su funcionamiento. La verificación es
  exclusivamente documental mediante fuentes y enlaces; no uses ejecución local,
  contenedores, máquinas virtuales ni sandboxes para validar la explotación.
- **Sin datos inventados.** Si un dato no se puede verificar con una fuente
  pública, dilo explícitamente en lugar de suponerlo o completarlo.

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
vector CVSS y el puntaje con su fuente (y cualquier discrepancia entre NVD, CNA
y fabricante), con enlaces de respaldo.

## Estado de madurez

Uno de: `Exploit`, `Prueba de Concepto` o `Indeterminado`. Explica brevemente
por qué se le asigna ese estado.

## Incidentes

- Organizaciones afectadas:
- Rubros afectados:
- Otros incidentes relevantes:

Cita la fuente de cada dato (avisos, reportes, CISA KEV, prensa especializada).
Si no hay incidentes o afectados públicos, indícalo expresamente.

## PoC / Exploit

Debe incluir la PoC o el exploit como enlace directo a su fuente original
(repositorio, advisory, gist o lista de correo) o código citado textualmente.
Si el estado de madurez es `Indeterminado` porque no hay PoC público, indícalo
de forma explícita aquí. Nunca ejecutes, compiles ni pruebes la PoC localmente
para verificarla; la validación es solo por fuentes.

## Remediación

Parche, versión corregida, mitigaciones y configuración recomendada.

## Referencias

- [Fuente oficial](https://example.com)
- [Análisis o aviso adicional](https://example.com)

Incluye todos los enlaces usados para justificar la entrada (aviso CNA/NVD,
boletín del fabricante, GHSA, parche/commit, PoC, registro de incidentes).
```

### Front matter

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `title` | Sí | Título visible en la tarjeta y la página. Si falta, se usa el primer `# Título` y, si tampoco existe, el nombre del archivo. |
| `severity` | Sí | `critical`, `high`, `medium` o `low`. Si falta, se deriva de `cvss`. |
| `vectorstring` | Sí | Vector CVSS, por ejemplo `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H`. |
| `cvss` | Sí | Puntaje numérico entre `0.0` y `10.0`; se muestra junto a la severidad. |
| `published` | Sí | Fecha de publicación en formato `YYYY-MM-DD`. |
| `updated` | Sí | Fecha de la última actualización del archivo en formato `YYYY-MM-DD`. Actualízala cada vez que edites la entrada; se usa para ordenar (más reciente primero) y filtrar por fecha. La hora mostrada sale del último commit del archivo. |
| `tags` | Recomendado | Lista `[a, b]` o valores separados por coma. |
| `description` | Opcional | Resumen mostrado en la tarjeta; si falta, se usa el primer párrafo del cuerpo. |

### Secciones del cuerpo

Todas son obligatorias y deben aparecer con encabezado `##` en el orden indicado:

1. **Descripción**: qué es la vulnerabilidad, producto y versiones afectadas, causa raíz.
2. **Explotación**: cómo se explota, requisitos y efecto.
3. **Estado de madurez**: exactamente uno de `Exploit`, `Prueba de Concepto` o `Indeterminado`, con una justificación breve.
4. **Incidentes**: organizaciones afectadas, rubros afectados y otros incidentes relevantes.
5. **PoC / Exploit**: enlace a la PoC o exploit original (o código citado textualmente). Si no hay PoC público, indicarlo explícitamente.
6. **Remediación**: parche, versión corregida, mitigaciones y configuración recomendada.
7. **Referencias**: enlaces a avisos oficiales, análisis, parches y fuentes
   citadas que respaldan cada afirmación.

### Verificación de fuentes

Cada dato numérico (CVSS, versiones, fechas) y cada afirmación sobre
explotación, madurez o incidentes debe poder rastrearse a un enlace de
`Referencias` o del cuerpo. Ante ambigüedad entre fuentes, expón la discrepancia
con enlaces en lugar de elegir una sin justificar. En resumen: la verificación
se hace leyendo y contrastando fuentes, **nunca ejecutando PoCs o exploits**.

### Formato del cuerpo

El cuerpo admite encabezados, párrafos, listas, citas, código, enlaces, énfasis y
separadores. El HTML crudo se escapa y los enlaces solo aceptan `https:`,
`mailto:` o rutas internas.
