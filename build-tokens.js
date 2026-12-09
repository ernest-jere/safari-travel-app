import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEV_ROOT = path.resolve(__dirname, '..');

const START_MARKER = '/* === DESIGN-TOKENS:START (do not edit manually) === */';
const END_MARKER = '/* === DESIGN-TOKENS:END === */';

const IGNORED_SEGMENTS = new Set([
  'primitive',
  'primitives',
  'semantics',
  'semantic',
  'theme',
  'shared',
  'global',
  'value',
  'mode-1',
  'light',
  'dark',
  'light-mode',
  'dark-mode'
]);

function sanitizeName(parts) {
  return parts
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function getTailwindPrefix(type, scopes = [], cleanPath = '') {
  if (scopes.includes('FONT_SIZE')) return 'text';
  if (scopes.includes('FONT_WEIGHT') || type === 'fontWeights') return 'font-weight';
  if (scopes.includes('STROKE_FLOAT')) return 'border-width';
  if (scopes.includes('CORNER_RADIUS') || type === 'borderRadius' || cleanPath.startsWith('radius-')) return 'radius';
  if (type === 'color') return 'color';
  if (type === 'text' || type === 'fontFamily' || cleanPath.startsWith('font-')) return 'font';
  if (type === 'spacing' || type === 'dimension') return 'spacing';
  return '';
}

function resolveValue(val, scopes = []) {
  if (typeof val === 'string') {
    const trimmed = val.trim();
    const aliasMatch = trimmed.match(/^\{(.+)\}$/);
    if (aliasMatch) {
      const refParts = aliasMatch[1]
        .split(/[./]/)
        .map((p) => p.toLowerCase().replace(/[^a-z0-9-]/g, '-'))
        .filter((p) => !IGNORED_SEGMENTS.has(p));
      const cleanRef = sanitizeName(refParts);
      return `var(--color-${cleanRef})`;
    }

    const remMatch = trimmed.match(/^([0-9.]+)rem$/);
    if (remMatch && scopes.includes('FONT_SIZE') && parseFloat(remMatch[1]) < 0.25) {
      const rawPx = parseFloat(remMatch[1]) * 16 * 16;
      const snappedPx = Math.round(rawPx);
      const correctedRem = Math.round((snappedPx / 16) * 1000) / 1000;
      return `${correctedRem}rem`;
    }

    return trimmed;
  }
  return String(val);
}

function extractTokens(node, pathParts = [], results = { themeMap: new Map(), darkMap: new Map(), lightMap: new Map() }) {
  if (!node || typeof node !== 'object') return results;

  const rawValue = node.$value !== undefined ? node.$value : node.value;

  if (rawValue !== undefined) {
    // Skip composite object tokens (e.g., multi-layer shadows or composite typography) to avoid [object Object]
    if (typeof rawValue === 'object' && rawValue !== null) {
      return results;
    }

    const type = (node.$type || node.type || '').trim();
    const scopes = (node.$extensions?.['com.figma.scopes'] || []).map((s) => s.trim());
    const formattedValue = resolveValue(rawValue, scopes);

    const normalizedParts = pathParts
      .flatMap((segment) => segment.split('/'))
      .map((p) => p.toLowerCase().replace(/[^a-z0-9-]/g, '-'))
      .filter(Boolean);

    const isDark = normalizedParts.includes('dark') || normalizedParts.includes('dark-mode');
    const isLight = normalizedParts.includes('light') || normalizedParts.includes('light-mode');
    const isSemanticColor =
      type === 'color' &&
      (isDark ||
        isLight ||
        normalizedParts.includes('semantic') ||
        normalizedParts.includes('semantics') ||
        normalizedParts.includes('theme'));

    const filteredParts = normalizedParts.filter((p) => !IGNORED_SEGMENTS.has(p));
    let cleanPath = sanitizeName(filteredParts);

    if (!cleanPath || cleanPath === 'color') return results;

    if (isSemanticColor) {
      const baseVar = `--${cleanPath}`;
      const themeVarName = `--color-${cleanPath}`;

      if (isDark) {
        results.darkMap.set(baseVar, `  ${baseVar}: ${formattedValue};`);
        return results;
      }

      results.lightMap.set(baseVar, `  ${baseVar}: ${formattedValue};`);
      results.themeMap.set(themeVarName, `  ${themeVarName}: var(${baseVar});`);
      return results;
    }

    const prefix = getTailwindPrefix(type, scopes, cleanPath);

    if (prefix === 'font' && cleanPath === 'font-family') {
      cleanPath = 'sans';
    } else if (prefix === 'font-weight' && cleanPath.startsWith('weight-')) {
      cleanPath = cleanPath.replace(/^weight-/, '');
    } else if (prefix === 'border-width' && cleanPath.endsWith('-width')) {
      cleanPath = cleanPath.replace(/-width$/, '');
    }

    const varName = prefix && !cleanPath.startsWith(`${prefix}-`)
      ? `--${prefix}-${cleanPath}`
      : `--${cleanPath}`;

    const finalValue = prefix === 'font' ? `"${formattedValue}", sans-serif` : formattedValue;
    results.themeMap.set(varName, `  ${varName}: ${finalValue};`);
    return results;
  }

  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    extractTokens(child, [...pathParts, key], results);
  }

  return results;
}

function findTokenFiles(appName) {
  const files = [];
  const rootEntries = fs.readdirSync(__dirname);
  for (const entry of rootEntries) {
    if (
      entry.endsWith('.json') &&
      (entry === `${appName}.json` ||
        entry === `${appName}.tokens.json` ||
        entry.startsWith(`${appName}-`))
    ) {
      files.push(path.join(__dirname, entry));
    }
  }
  const subFolder = path.join(__dirname, appName);
  if (fs.existsSync(subFolder) && fs.statSync(subFolder).isDirectory()) {
    for (const entry of fs.readdirSync(subFolder)) {
      if (entry.endsWith('.json')) {
        files.push(path.join(subFolder, entry));
      }
    }
  }
  return files;
}

function buildForApp(appName) {
  const appFolder = path.join(DEV_ROOT, appName);
  const inputFiles = findTokenFiles(appName);
  const indexCssFile = path.join(appFolder, 'src', 'index.css');

  if (!fs.existsSync(appFolder)) {
    console.warn(`[Warning] Target app folder not found -> ${appFolder}. Skipping.`);
    return;
  }

  if (inputFiles.length === 0) {
    console.warn(`[Warning] No token files found for "${appName}" in C:\\Work\\dev\\design-tokens. Skipping.`);
    return;
  }

  const results = { themeMap: new Map(), darkMap: new Map(), lightMap: new Map() };
  for (const file of inputFiles) {
    const rawJson = JSON.parse(fs.readFileSync(file, 'utf-8'));
    extractTokens(rawJson, [], results);
  }

  const themeVars = Array.from(results.themeMap.values());
  const lightVars = Array.from(results.lightMap.values());
  const darkVars = Array.from(results.darkMap.values());

  let generatedBlock = `${START_MARKER}\n@theme inline {\n${themeVars.join('\n')}\n}\n`;
  if (lightVars.length > 0) {
    generatedBlock += `\n:root, .light {\n${lightVars.join('\n')}\n}\n`;
  }
  if (darkVars.length > 0) {
    generatedBlock += `\n.dark, .dark-theme {\n${darkVars.join('\n')}\n}\n`;
  }
  generatedBlock += `${END_MARKER}`;

    fs.mkdirSync(path.dirname(indexCssFile), { recursive: true });

  const googleFontsHost = ['fonts', 'googleapis', 'com'].join('.');
  const googleFontsImport = `@import url('https://${googleFontsHost}/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700;800&display=swap');`;

  let existingCss = fs.existsSync(indexCssFile)
    ? fs.readFileSync(indexCssFile, 'utf-8')
    : '@import "tailwindcss";\n';

  if (existingCss.includes('--social-bg:') && existingCss.includes('width: 1126px')) {
    existingCss = '@import "tailwindcss";\n';
  }

  // Strip any existing or broken @import rules so they never sit below @theme
  existingCss = existingCss
    .replace(/@import\s+url\([^)]+\);?\r?\n?/g, '')
    .replace(/@import\s+["']tailwindcss["'];?\r?\n?/g, '')
    .trim();

  // Always place Google Fonts first, followed immediately by Tailwind CSS v4
  existingCss = `${googleFontsImport}\n@import "tailwindcss";\n\n${existingCss}`;


  if (!existingCss.includes('@import "tailwindcss"')) {
    existingCss = `@import "tailwindcss";\n\n${existingCss}`;
  }

  const markerRegex = new RegExp(
    `${START_MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${END_MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`
  );

  const updatedCss = markerRegex.test(existingCss)
    ? existingCss.replace(markerRegex, generatedBlock)
    : `${existingCss.trimEnd()}\n\n${generatedBlock}\n`;

  fs.writeFileSync(indexCssFile, updatedCss, 'utf-8');
  console.log(
    `[${appName}] Merged ${inputFiles.length} file(s) -> ${themeVars.length} @theme tokens, ${lightVars.length} light vars, ${darkVars.length} dark vars.`
  );
}

const targetArg = process.argv[2];

if (targetArg) {
  buildForApp(targetArg);
} else {
  const ignoredFiles = new Set(['package.json', 'package-lock.json', 'tsconfig.json']);
  const appNames = new Set();

  for (const entry of fs.readdirSync(__dirname)) {
    const fullPath = path.join(__dirname, entry);
    if (fs.statSync(fullPath).isDirectory()) {
      appNames.add(entry);
    } else if (entry.endsWith('.json') && !ignoredFiles.has(entry)) {
      const base = entry.replace(/\.tokens\.json$|\.json$/, '').replace(/-(primitives|semantics|semantic)$/, '');
      appNames.add(base);
    }
  }

  for (const appName of appNames) {
    buildForApp(appName);
  }
}
