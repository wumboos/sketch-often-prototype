# SketchOften - Mobile Sketch Practice App

A React-based proof-of-concept for a mobile sketch practice application inspired by SketchDaily. This app provides timed drawing sessions with reference images to help artists improve their sketching skills.

## 🎨 Features

### Current POC Features
- **Drawing Canvas**: Interactive canvas with multiple brush tools
- **Reference Images**: Side-by-side reference image display with zoom/pan
- **Timer System**: Configurable countdown timer for drawing sessions
- **Tool Selection**: Brush, eraser, and color picker
- **Session Management**: Start new sessions with different references
- **Responsive Design**: Works on desktop and tablet devices

### Drawing Tools
- Multiple brush types (Brush, Eraser)
- Adjustable brush sizes (1px - 16px)
- Color palette with 10 preset colors
- Undo/Redo functionality
- Clear canvas option
- Save drawing capability

### Reference System  
- Multiple categories: Figure, Animals, Objects, Hands
- Random image selection
- Zoom and pan controls
- Minimize/maximize reference panel
- High-quality reference images from Unsplash

### Timer Features
- Multiple duration presets (1, 5, 10, 30 minutes, unlimited)
- Visual circular progress indicator
- Play/pause/reset controls
- Auto-completion notifications

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository
```bash
git clone <repository-url>
cd sketch-often
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Drawing Engine**: Konva.js + React-Konva
- **Styling**: Tailwind CSS + Custom CSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useCallback)
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
