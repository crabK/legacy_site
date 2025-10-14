const gulp = require('gulp');
const sass = require('gulp-dart-sass');
const cleanCSS = require('gulp-clean-css');

// Sassをコンパイル（ディレクトリ構造を維持）
function compileSass() {
  return gulp
    .src('./src/**/*.scss', { base: './src' }) // base を指定
    .pipe(sass().on('error', sass.logError))
    .pipe(
      cleanCSS({
        level: {
          1: { tidyAtRules: true },
        },
      })
    )
    .pipe(gulp.dest('./')); // dist にそのまま構造コピー
}

// ファイル変更を監視
function watchFiles() {
  gulp.watch('./src/**/*.scss', compileSass);
}

exports.sass = compileSass;
exports.watch = watchFiles;
exports.default = gulp.series(compileSass, watchFiles);
