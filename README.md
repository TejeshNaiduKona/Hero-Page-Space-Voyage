# Space Voyage Hero Page

A cinematic, animated hero page built with React, TypeScript, Vite, Tailwind CSS v4, and Motion.

The experience includes:

- A full-screen looping space video background
- A timed loading intro with rotating words and a progress counter
- Animated headline text reveal (`BlurText` component)
- Glassmorphism navigation and CTA elements
- Responsive layout for desktop and mobile

## Tech Stack

- React 19
- TypeScript
- Vite 7
- Tailwind CSS v4 (via `@import "tailwindcss"`)
- Motion (`motion/react`)
- Lucide React icons

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

### 5. Run lint checks

```bash
npm run lint
```

## Project Structure

```text
src/
  App.tsx                    # Main hero page layout and animation flow
  index.css                  # Theme tokens, fonts, and glass utility styles
  components/
    LoadingScreen.tsx        # Intro overlay with rotating words + progress bar
    BlurText.tsx             # Blur-to-sharp staggered text reveal component
```

## Customization Guide

- Hero copy and CTA labels: edit `src/App.tsx`
- Loading words (`Design`, `Create`, `Inspire`): edit `words` in `src/components/LoadingScreen.tsx`
- Intro duration and timing: adjust values in `src/components/LoadingScreen.tsx`
- Heading animation mode (`words` vs `letters`): change props passed to `BlurText` in `src/App.tsx`
- Theme colors and fonts: edit CSS theme variables in `src/index.css`
- Background video source: update the `<source src="..." />` in `src/App.tsx`

## Notes

- The page currently uses a remote video URL. Internet access is required for the background video to load.
- `index.html` preloads both the poster image and video for smoother startup.

## License

No license file is currently included in this repository.
