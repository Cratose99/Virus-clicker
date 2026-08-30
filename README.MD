# Virus Clicker

A pixel outbreak clicker for **Android** and **iPhone**. Tap the virus, buy hosts, unlock awards, and keep your save on the device.

## Play

- Tap the virus to infect.
- Open the store to buy Bats, Shoppers, Restaurants, Hotels, Airports, Towns, and Cities.
- Each host adds idle viruses per second. Some hosts also boost tap power.
- Awards unlock as you click, spend, and spread.
- Settings can mute sound, toggle haptics, or reset the outbreak. Resetting stores the run on your personal board.

Progress is saved in the browser / app storage. Coming back later grants a capped slice of idle spread.

## Web / PWA (Android and iPhone)

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

To install it like a native app:

- **Android Chrome:** menu → Add to Home screen.
- **iPhone Safari:** Share → Add to Home Screen.

The app is a standalone PWA (`display: standalone`, portrait, black theme) so it opens full-screen after install.

```bash
npm run build
```

Serve the `build` folder from any static host, then install from that URL.

## Native Android and iOS (Capacitor)

The web build is the game. Capacitor wraps that same build as a store-ready shell.

Capacitor is already in the project. After `npm install`:

```bash
npx cap add android
npx cap add ios
npm run cap:sync
```

Then open the native projects:

```bash
npx cap open android
npx cap open ios
```

- Android Studio can run an emulator or ship an APK / Play bundle.
- Xcode on a Mac can run an iPhone simulator or ship an App Store build.

`capacitor.config.json` already points at the `build` folder and uses `com.virusclicker.app`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Dev server |
| `npm test` | Game economy and UI smoke tests |
| `npm run build` | Production web build |
| `npm run cap:sync` | Build the web app and copy it into native projects |

This project still uses Create React App 3. Scripts set `NODE_OPTIONS=--openssl-legacy-provider` so they run on modern Node.
