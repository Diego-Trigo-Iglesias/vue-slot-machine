# vue-tragaperras

Máquina tragaperras de tres rodillos hecha con Vue 3 y Vite. Se juega con
monedas ficticias.

## Reglas

- Se empieza con 100 monedas y cada tirada cuesta 10.
- Si los tres rodillos coinciden, el premio es el valor del símbolo por 3:

  | Símbolo | Valor | Premio |
  | --- | --- | --- |
  | Cereza | 10 | 30 |
  | Limón | 20 | 60 |
  | Naranja | 30 | 90 |
  | Sandía | 50 | 150 |

- La partida termina cuando no quedan monedas para otra tirada. El botón «X»
  empieza una nueva.

## Puesta en marcha

Requiere Node 24 (ver `.nvmrc`).

```sh
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Tests con Vitest |
| `npm run build` | Compila en `dist/`, la carpeta que publica Netlify |
| `npm run preview` | Sirve la compilación en local |

## Estructura

- `src/slot.js`: reglas del juego (rodillos, cobro y premio).
- `src/App.js` y `src/App.vue`: estado e interfaz.
