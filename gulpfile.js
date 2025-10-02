const gulp = require('gulp');
const sass = require('gulp-dart-sass');

// Sassをコンパイル（ディレクトリ構造を維持）
function compileSass() {
  return gulp
    .src('./src/**/*.scss', { base: './src' }) // base を指定
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('./')); // dist にそのまま構造コピー
}

// ファイル変更を監視
function watchFiles() {
  gulp.watch('./src/**/*.scss', compileSass);
}

exports.sass = compileSass;
exports.watch = watchFiles;
exports.default = gulp.series(compileSass, watchFiles);
