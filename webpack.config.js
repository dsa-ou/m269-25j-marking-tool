// Extra webpack rules, merged into JupyterLab's extension build
const path = require('path');

const binaryFiles = path.resolve(__dirname, 'src/binary_files');

module.exports = {
  module: {
    rules: [
      // Bundle Python files from src/python_files/ as plain text
      { test: /\.py$/, type: 'asset/source' },
      // Bundle the encrypted AL tests (al_tests.enc) as plain text
      { test: /\.enc$/, type: 'asset/source' },
      // Bundle every file in src/binary_files/ as a base64 data URL. Last, so
      // it wins over JupyterLab's own rules for images. The mimetype is fixed
      // as not every extension (e.g. .graph) has one, and it isn't used.
      {
        include: binaryFiles,
        type: 'asset/inline',
        generator: { dataUrl: { encoding: 'base64', mimetype: 'application/octet-stream' } }
      }
    ]
  },
  resolve: {
    // 'python_files/x.py' always means src/python_files/x.py, whether
    // imported from src/ or the compiled lib/ (likewise binary_files)
    alias: {
      python_files: path.resolve(__dirname, 'src/python_files'),
      binary_files: binaryFiles
    }
  }
};
