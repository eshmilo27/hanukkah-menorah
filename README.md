# Eight Nights of Light

An interactive 3D mosaic Hanukkah menorah that adds one holiday candle each night. The raised shamash is shown separately and is not counted among the eight holiday candles.

[![Open the app](https://img.shields.io/badge/Open%20the%20app-Eight%20Nights%20of%20Light-1b2942?style=for-the-badge)](https://eshmilo27.github.io/hanukkah-menorah/)

## Screenshots

**English**

![English app showing the 3D mosaic menorah with three lit holiday candles and the shamash](screenshot-mosaic-en.png)

**עברית**

![Hebrew app showing the 3D mosaic menorah with three lit holiday candles and the shamash](screenshot-mosaic-he.png)

## Run locally

No installation or build is required. With Python 3 installed, run this from the app directory:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) in a modern browser. If serving from the parent directory instead, open `/menorah/`. Stop the server with Ctrl+C. The app uses system fallback fonts if Google Fonts cannot be reached.

## Explore

Choose English or עברית using the language selector. Hebrew mode translates the interface, dates, and accessibility labels and uses a right-to-left layout. Select a night to see its date and candle count. Use the arrows beside the year to explore celebrations from 1900 through 2100, or select **Return to today** to restore the automatic selection. Outside Hanukkah, the app previews the first night of the upcoming celebration.

The silver 3D menorah features blue mosaic details and alternating blue and white candles. Flames flicker from side to side; they remain still when your device requests reduced motion.

Dates are calculated using the browser's Hebrew calendar. Automatic selection uses the device's local time and approximates the evening boundary as 6 p.m.; it does **not** calculate local sunset or religious candle-lighting times.

## Test

With Node.js installed, run from the app directory:

```sh
node --test calendar.test.mjs candles.test.mjs i18n.test.mjs
```
