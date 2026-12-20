# Mëso&Puno

Mëso&Puno është një platformë web për studentët e Kosovës që kërkojnë punë fleksibile dhe për entitetet që duan të shpallin mundësi pune pjesa-kohësisht.

Platforma i ndihmon studentët të gjejnë punë sipas kategorisë, qytetit, aftësive dhe orarit të tyre universitar. Entitetet mund të publikojnë shpallje dhe të menaxhojnë kandidatët.

## Çfarë përmban

- Landing page me prezantim të platformës
- Regjistrim dhe hyrje demo për studentë dhe entitete
- Kërkim, filtrim dhe shikim të shpalljeve të punës
- Llogaritje të përputhjes mes studentit dhe punës
- Menaxhim të orarit universitare dhe disponueshmërisë
- Aplikime dhe gjendjen e tyre
- Panel për entitetet dhe shpalljet e tyre
- Ruajtje lokale në `localStorage` të browser-it

## Teknologjitë

- React 18
- TypeScript
- Vite
- Lucide React
- CSS i personalizuar

## Kërkesat

- Node.js 20 ose më i ri
- npm

## Si ta nisni projektin

1. Klononi repository-n dhe hapni folderin e projektit:

```bash
git clone <repository-url>
cd meso-puno
```

2. Instaloni varësitë:

```bash
npm install
```

3. Nisni serverin lokal:

```bash
npm run dev
```

4. Hapni adresën që shfaqet në terminal, zakonisht:

```text
http://localhost:5173
```

## Si ta provoni shpejt

Në dritaren e hyrjes, përdorni butonin **Student** ose **Entitet** nën “Provo panelin demo”.

- **Student**: shikon punët e rekomanduara, përputhjen, orarin dhe aplikimet.
- **Entitet**: shikon kandidatë, shpalljet dhe menaxhimin e aplikimeve.

## Komandat

```bash
npm run dev      # Nis serverin lokal Vite
npm run build    # Kontrollon TypeScript dhe krijon versionin për prodhim
npm run preview  # Parashikon versionin e ndërtuar
```

Për të provuar versionin e prodhimit:

```bash
npm run build
npm run preview
```

## Struktura e projektit

```text
meso-puno/
├── public/          # Skedarë statikë
├── src/
│   ├── App.tsx      # Komponentet dhe logjika kryesore e aplikacionit
│   ├── data.ts      # Të dhënat demo dhe llogaritja e përputhjes
│   ├── main.tsx     # Pika hyrëse e React
│   └── styles.css   # Stilet e aplikacionit
├── index.html
├── package.json
└── vite.config.ts
```

## Të dhënat dhe autentifikimi

Ky projekt është një prototip frontend. Nuk ka backend, bazë të dhënash apo autentifikim real. Hyrja dhe të dhënat e demo-profilit ruhen vetëm për demonstrim; disa ndryshime ruhen në `localStorage` të browser-it.

Për përdorim në prodhim do të nevojiten API, bazë të dhënash dhe sistem i sigurt autentifikimi.
