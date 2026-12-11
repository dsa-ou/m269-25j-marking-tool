// Every file in src/binary_files/ is bundled into the extension automatically,
// base64 encoded ('binary_files' is an alias set up in webpack.config.js).
// import.meta.webpackContext is declared in bundledPython.ts.

const context = import.meta.webpackContext('binary_files', { recursive: false, regExp: /^\.\/[^/]+$/ });

/**
 * The base64 contents of the bundled file with this name (e.g. 'map.png'),
 * or undefined if there isn't one in src/binary_files/.
 */
export function getBundledBinary(filename: string): string | undefined {
  const key = `./${filename}`;
  if (!context.keys().includes(key)) {
    return undefined;
  }
  const module = context(key);
  // Bundled as a data URL: 'data:<mimetype>;base64,<contents>'
  const dataUrl: string = typeof module === 'string' ? module : module.default;
  return dataUrl.slice(dataUrl.indexOf(',') + 1);
}
