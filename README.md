# Web mini tools

Small, dependency-free tools for front-end development. Open the local index.html in your browser. All calculations run on your device.

## Fluid type

Enter minimum and maximum font sizes and their viewport breakpoints in pixels. Resize your browser to preview the result, then copy the generated CSS.

For example, 16px at 400px and 32px at 1200px yields:

```css
font-size: clamp(16px, 8px + 2vw, 32px);
```

Check readability at different zoom levels before using the result in production.

## Tests

Run `node --test` with Node.js 20 or later.
