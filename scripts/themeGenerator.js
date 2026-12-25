const fs = require("fs");
const path = require("path");

const themePath = path.join(__dirname, "../src/config/theme.json");
const outPath = path.join(__dirname, "../src/styles/theme-generated.css");

const theme = JSON.parse(fs.readFileSync(themePath, "utf8"));
const def = theme.colors.default;
const dark = theme.colors.darkmode;

const css = `/* Auto-generated from src/config/theme.json via scripts/themeGenerator.js */
:root {
  --color-primary: ${def.theme_color.primary};
  --color-primary-dark: ${def.theme_color.primary_dark};
  --color-sky: ${def.theme_color.sky};
  --color-meadow: ${def.theme_color.meadow};
  --color-body: ${def.theme_color.body};
  --color-surface: ${def.theme_color.surface};
  --color-pill: ${def.theme_color.pill};
  --color-border: ${def.theme_color.border};
  --color-glass: ${def.theme_color.glass};
  --color-text: ${def.text_color.default};
  --color-text-muted: ${def.text_color.muted};
  --color-text-light: ${def.text_color.light};
}

.dark {
  --color-primary: ${dark.theme_color.primary};
  --color-primary-dark: ${dark.theme_color.primary_dark};
  --color-sky: ${dark.theme_color.sky};
  --color-meadow: ${dark.theme_color.meadow};
  --color-body: ${dark.theme_color.body};
  --color-surface: ${dark.theme_color.surface};
  --color-pill: ${dark.theme_color.pill};
  --color-border: ${dark.theme_color.border};
  --color-glass: ${dark.theme_color.glass};
  --color-text: ${dark.text_color.default};
  --color-text-muted: ${dark.text_color.muted};
  --color-text-light: ${dark.text_color.light};
}
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, css, "utf8");
console.log("Generated src/styles/theme-generated.css from src/config/theme.json");
