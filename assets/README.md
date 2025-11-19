# Assets Directory

This directory contains application assets for the AI Contract Analyzer.

## Required Assets

### Icons

For production build, you need to provide:

1. **icon.ico** (Windows icon)
   - Recommended sizes: 16x16, 32x32, 48x48, 64x64, 128x128, 256x256
   - Format: ICO
   - Used for: Application icon, taskbar, file associations

2. **icon.png** (Application icon)
   - Size: 512x512 or 1024x1024
   - Format: PNG with transparency
   - Used for: About page, splash screen

3. **loading.gif** (Optional)
   - Animated GIF for installer
   - Size: 300x300 recommended
   - Used for: Installation progress

## Creating Icons

### Using Online Tools
- [ICO Convert](https://icoconvert.com/) - Convert PNG to ICO
- [RealFaviconGenerator](https://realfavicongenerator.net/) - Generate all sizes

### Using Design Software
- Adobe Photoshop
- GIMP (free)
- Inkscape (free, for SVG)

### Placeholder Icons

For development/testing, you can use simple solid color icons or the Electron default icon.

To use the default Electron icon during development, the build process will handle it automatically.

## Icon Guidelines

- **Style**: Modern, flat design
- **Colors**: Professional (blues, grays recommended)
- **Symbol**: Document/contract related (e.g., document with AI symbol)
- **Clarity**: Should be recognizable at 16x16 pixels

## Example Icon Concept

```
┌─────────────────┐
│   📄            │  Document icon
│     + 🤖        │  Combined with AI/brain symbol
└─────────────────┘
```

Or professional version:
- Clean document outline
- Subtle neural network pattern in background
- Blue/white color scheme for trust and professionalism
