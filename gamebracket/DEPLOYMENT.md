# 🚀 GameBracket – Guía de Despliegue

## Despliegue en Vercel (Recomendado)

### 1. Subir a GitHub

```bash
cd gamebracket
git init
git add .
git commit -m "Initial commit: GameBracket v1"
git remote add origin https://github.com/TU_USUARIO/gamebracket.git
git push -u origin main
```

### 2. Conectar con Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Pulsa **"Add New" → "Project"**.
3. Selecciona el repositorio `gamebracket`.
4. Vercel detectará automáticamente que es un proyecto Vite.
5. Pulsa **"Deploy"**.
6. Tu sitio estará en `https://gamebracket-XXXXX.vercel.app`.

### 3. Configurar dominio propio

1. En Vercel, ve a **Settings → Domains**.
2. Añade tu dominio (ej: `gamebracket.com`).
3. Configura los DNS en tu proveedor:
   - **CNAME**: `@` → `cname.vercel-dns.com`
   - O **A record**: `@` → `76.76.21.21`
4. Espera propagación DNS (hasta 48h).

---

## Google Analytics 4 (GA4)

1. Ve a [analytics.google.com](https://analytics.google.com).
2. Crea una propiedad GA4 → Copia el **Measurement ID** (`G-XXXXXXXXXX`).
3. En `index.html`, descomenta las líneas de GA4 y reemplaza `G-XXXXXXXXXX`:

```html
<script
    async
    src="https://www.googletagmanager.com/gtag/js?id=G-TU_ID"
></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "G-TU_ID");
</script>
```

---

## Google AdSense

1. Ve a [adsense.google.com](https://adsense.google.com) y solicita aprobación.
2. Una vez aprobado, copia tu **Publisher ID** (`ca-pub-XXXXXXXXXX`).
3. En `index.html`, descomenta la línea de AdSense:

```html
<script
    async
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-TU_ID"
    crossorigin="anonymous"
></script>
```

4. Reemplaza los divs `.ad-banner` por bloques de anuncio reales de AdSense.

---

## Estructura del Proyecto

```
gamebracket/
├── index.html              # Entrada HTML con meta SEO
├── vercel.json             # Configuración SPA para Vercel
├── vite.config.js          # Configuración Vite
├── DEPLOYMENT.md           # Este archivo
├── src/
│   ├── main.jsx            # Punto de entrada React
│   ├── App.jsx             # Router principal (lazy loading)
│   ├── index.css           # Design system global
│   ├── components/
│   │   ├── Header.jsx/css  # Navegación sticky
│   │   ├── Footer.jsx/css  # Pie de página
│   │   ├── BracketTree.jsx/css  # Visualización del bracket
│   │   ├── BracketNode.jsx/css  # Nodo individual de partido
│   │   ├── MatchModal.jsx/css   # Modal edición de resultado
│   │   └── RankingTable.jsx/css # Tabla de clasificación
│   ├── pages/
│   │   ├── Home.jsx/css              # Página principal
│   │   ├── CreateTournament.jsx/css  # Wizard creación torneo
│   │   ├── TournamentView.jsx/css    # Vista del torneo
│   │   ├── LandingGeneral.jsx/css    # Landing SEO principal
│   │   ├── LandingEAFC.jsx           # Landing SEO EA FC
│   │   └── LandingValorant.jsx       # Landing SEO Valorant
│   ├── utils/
│   │   ├── bracketGenerator.js       # Motor de brackets
│   │   ├── rankingEngine.js          # Motor de ranking
│   │   ├── tournamentSerializer.js   # JSON → lz-string URL
│   │   ├── tournamentParser.js       # URL → JSON (validado)
│   │   ├── tournamentExporter.js     # Descarga .json
│   │   └── tournamentImporter.js     # Importa .json
│   ├── services/
│   │   └── tournamentStorage.js      # Abstracción localStorage
│   └── context/
│       └── TournamentContext.jsx      # Estado global
```

---

## Comandos

| Comando           | Descripción            |
| ----------------- | ---------------------- |
| `npm run dev`     | Servidor de desarrollo |
| `npm run build`   | Build de producción    |
| `npm run preview` | Preview del build      |
