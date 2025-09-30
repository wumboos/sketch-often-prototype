# SketchOften - Mobile App Wireframes

## Overview
Mobile sketch practice app with drawing canvas, reference images, and timer functionality.

## Screen Layout Wireframes

### 1. Main Drawing Screen (Primary Interface)

```
┌─────────────────────────────────────────┐
│ SketchOften          [⚙️] [👤] [📱]    │ ← Header
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────┐  ┌─────────────────────────┐│
│  │         │  │                         ││ ← Reference Image + Canvas
│  │ REF IMG │  │                         ││
│  │ 200x300 │  │      DRAWING           ││
│  │         │  │       CANVAS            ││
│  │         │  │                         ││
│  └─────────┘  │                         ││
│               │                         ││
│  Timer: 05:00  │                         ││
│  [⏸️] [🔄]    │                         ││
│               └─────────────────────────┘│
├─────────────────────────────────────────┤
│ 🖌️ ✏️ ✒️ 🖍️ | 🎨 | ↩️ 🗑️ | 💾        │ ← Drawing Tools
└─────────────────────────────────────────┘
```

### 2. Reference Selection Screen

```
┌─────────────────────────────────────────┐
│ ← Choose Reference        [❌]          │
├─────────────────────────────────────────┤
│ Categories:                             │
│ [Figure] [Animals] [Objects] [Hands]    │
│                                         │
│ Timer Duration:                         │
│ [1min] [5min] [10min] [30min] [∞]      │
│                                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│ │  IMG 1  │ │  IMG 2  │ │  IMG 3  │     │
│ └─────────┘ └─────────┘ └─────────┘     │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│ │  IMG 4  │ │  IMG 5  │ │  IMG 6  │     │
│ └─────────┘ └─────────┘ └─────────┘     │
│                                         │
│           [Start Drawing] ←             │
└─────────────────────────────────────────┘
```

### 3. Settings Screen

```
┌─────────────────────────────────────────┐
│ ← Settings                              │
├─────────────────────────────────────────┤
│ Drawing Settings:                       │
│ • Canvas size: [Small][Med][Large]      │
│ • Default brush: [Pencil▼]              │
│ • Pressure sensitivity: [ON/OFF]        │
│                                         │
│ Timer Settings:                         │
│ • Auto-start: [ON/OFF]                  │
│ • Sound alerts: [ON/OFF]                │
│                                         │
│ Storage:                                │
│ • Auto-save drawings: [ON/OFF]          │
│ • Cloud backup: [ON/OFF]                │
│                                         │
│ About:                                  │
│ • Version 1.0.0                         │
│ • [Privacy Policy]                      │
│ • [Terms of Service]                    │
└─────────────────────────────────────────┘
```

### 4. Gallery Screen

```
┌─────────────────────────────────────────┐
│ ← My Drawings              [🗂️] [🔍]    │
├─────────────────────────────────────────┤
│ Recent Drawings:                        │
│                                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│ │ TODAY   │ │ 2 DAYS  │ │ 1 WEEK  │     │
│ │ 5 min   │ │ 10 min  │ │ 30 min  │     │
│ │ Figure  │ │ Animal  │ │ Hands   │     │
│ └─────────┘ └─────────┘ └─────────┘     │
│                                         │
│ This Week: 12 drawings                  │
│ Total: 156 drawings                     │
│                                         │
│ [📊 View Stats]                         │
└─────────────────────────────────────────┘
```

## Key UI Components

### Drawing Tools Panel
- **Brushes**: Pencil, Pen, Marker, Charcoal
- **Colors**: Color picker with common colors
- **Actions**: Undo, Redo, Clear, Save
- **Zoom**: Zoom in/out, fit to screen

### Timer Component
- **Visual countdown** with circular progress
- **Play/Pause** controls
- **Reset** option
- **Time presets**: 1, 5, 10, 30 minutes, unlimited

### Reference Image Panel
- **Resizable** reference image
- **Zoom/Pan** capabilities
- **Minimize/Maximize** options
- **Info overlay** (category, source)

## Responsive Design Notes

### Portrait Mode (Primary)
- Reference image: 35% of screen width
- Drawing canvas: 65% of screen width
- Tools at bottom

### Landscape Mode
- Reference image: 25% of screen width
- Drawing canvas: 75% of screen width
- Tools on right side

### Tablet Adaptations
- Larger reference images
- More tool options visible
- Split-screen friendly

## Interaction Patterns

### Touch Gestures
- **Single tap**: Select tool/color
- **Long press**: Tool options menu
- **Pinch/Zoom**: Canvas zoom
- **Two-finger pan**: Canvas navigation
- **Swipe**: Switch between tools

### Drawing Interactions
- **Pressure sensitivity**: Line thickness variation
- **Palm rejection**: Ignore palm touches
- **Stylus support**: Apple Pencil, S-Pen compatibility

## Accessibility Features
- **High contrast mode** support
- **Large text** options
- **Voice over** compatibility
- **Color blind** friendly palette
- **Motor accessibility** - adjustable touch targets

## State Management
- **Auto-save** drawings every 30 seconds
- **Session persistence** across app restarts
- **Offline mode** support
- **Cloud sync** when connected