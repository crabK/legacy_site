// commonjs 形式で記述（エラーが出るので仕方なく）
const js = require('@eslint/js');
const prettierConfig = require('eslint-config-prettier');
const pluginHtml = require('eslint-plugin-html');

const ignoreConfig = {
  ignores: ['gulpfile.js', 'node_modules/**'],
};

module.exports = [
  ignoreConfig, // 除外設定
  js.configs.recommended, // JS の基本ルール
  prettierConfig, // Prettier と競合するルールを無効化
  {
    plugins: {
      html: pluginHtml, // HTML 内 <script> を lint
    },
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // ブラウザのグローバル変数を許可consoleとかエラーにならなくなる
        require: 'readonly', // Node の require を許可
        module: 'readonly', // Node の module を許可
        __dirname: 'readonly', // Node の __dirname を許可
        process: 'readonly', // Node の process を許可
      },
    },
  },
  {
    files: ['**/*.html'],
    processor: 'html/html',
  },
];
