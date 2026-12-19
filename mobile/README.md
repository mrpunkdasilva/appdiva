# Diva App

Mobile application for the **Diva** ecosystem, built with **Expo** and **React Native** (SDK 58) using file-based routing via **Expo Router**.

## Visual Identity & Design System

The app interface follows the **Diva — Editorial Self-Care** Design System, maintained in Stitch:

- **Stitch Project:** Diva App Mobile Prototype (`10126874886173528730`)
- **Official Logo:** Diva — Logo Option 62 (Reclining Silhouette) (`node_11641268862387885773` / `images/diva_logo_opt62.jpg`), stored locally at `assets/images/diva-logo.jpg`
- **Primary Palette:** Deep plum (`#1F0010` / `#3D1128`), soft rose (`#FED9E6`), warm ivory (`#FFF8F8`), and terracotta (`#C86D58`)
- **Typography:** Cormorant Garamond (headings), Lato (body text and controls), and Spline Sans Mono (values and codes)

To sync screens or assets directly with the Stitch CLI:

```bash
npx @google/stitch
```

See the official documentation at [stitch.google.com/docs/cli/overview](https://stitch.google.com/docs/cli/overview/) if you need to install or sign in.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

3. In the terminal output, choose how to open the app:
   - Press `a` to open in the Android emulator
   - Press `i` to open in the iOS simulator
   - Press `w` to open on the web
   - Or scan the QR code with the **Expo Go** app

## Code Checks

Before finishing any change, run the TypeScript typecheck and linter:

```bash
npx tsc --noEmit
npx expo lint
```

## Project Structure

```text
assets/
  images/
    diva-logo.jpg        # Official logo (Option 62 - Reclining Silhouette)
src/
  app/
    _layout.tsx          # Font loading, splash screen, and theme provider
    index.tsx            # Home screen (Explore)
    explore.tsx          # Diva Design System showcase
  components/
    diva/                # Core UI components (DivaLogo, DivaButton, DivaCard, DivaChip, DivaBadge, DivaAlert)
  constants/
    theme.ts             # Design System colors, typography, spacing, and border radii
```

## License

This is a private and proprietary project. All rights reserved. See the [LICENSE](./LICENSE) file for more details.
