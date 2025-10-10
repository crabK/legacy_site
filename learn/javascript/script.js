'use strict';
// 画面にアラートとコンソールログを出す
// alert('hello world');
// console.log('hello world');
// ｐタグに文字列を追加する
const element = document.getElementById('innerTest');
element.textContent = '<strong>hello world</strong>';
element.innerHTML += '<strong>hello world</strong>';
/* ここまでブラウザが提供している機能による記述 */
// 数字を入れてボタンを押すと偶数か奇数か判定する
const button = document.getElementById('testButton');
button.addEventListener('click', function () {
  const numberInput = document.getElementById('number');
  const value = numberInput.value;
  const num = parseInt(value); // 文字列を数値に変換
  if (num % 2 == 0) {
    alert('偶数です');
  } else if (num % 2 == 1) {
    alert('奇数です');
  } else {
    alert('数字を入力してください');
  }
});
// 配列の要素をリスト表示する
let fruits = ['りんご', 'みかん', 'バナナ'];
let fruitsStr = '';
for (let i = 0; i < fruits.length; i++) {
  fruitsStr += `<li class="fruit">${fruits[i]}</li>`;
}
const arrayElm = document.getElementById('arrayTest');
arrayElm.innerHTML = fruitsStr;
// クラス名が fruit の要素を取得してコンソールに表示する
const fruitElms = document.getElementsByClassName('fruit'); // HTMLCollection という配列のようなオブジェクトが返る
for (let i = 0; i < fruitElms.length; i++) {
  const fruitElm = fruitElms[i];
  console.log(fruitElm.textContent);
}
// 色を表すオブジェクトを作成して利用する
let colorObj = {
  red: '#ff0000',
  green: '#00ff00',
  blue: '#0000ff',
};
console.log(colorObj.red);
console.log(colorObj['green']);
colorObj.yellow = '#ffff00'; // プロパティの追加

// 簡単なストップウォッチを作る
// 要件
// デフォルトは00:00:00
// スタートボタンを押すと1秒ごとに時間が進む
// ストップボタンを押すと時間が止まる
// 再度スタートボタンを押すと0秒から再開する
// カウントアップ状態になると開始時刻を操作ログとして表示
// 停止状態のときに停止時刻を操作ログとして表示
// リオファクタリングすること
// オプションで文字色と背景色を指定できるようにする
// 全体をクラスにする
class StopWatch {
  constructor(options = {}) {
    this.options = options;
  }
  init() {
    let { color, backgroundColor } = options;

    color = color || '#000000';
    backgroundColor = backgroundColor || '#ffffff';

    const display = document.getElementsByClassName('display')[0];
    display.style.color = color; // styleobjectを利用してCSSを直接指定できる
    display.style.backgroundColor = backgroundColor;

    this.logElm = document.querySelector('.log'); // constractorではDOM操作できない

    let timer = null;

    const startButton = document.getElementsByClassName('startButton')[0];
    startButton.addEventListener('click', () => {
      // functionは実行時に独自のthisを持つが、アロー関数は外側のthisを継承する
      if (timer !== null) {
        return; // すでにタイマーが動いている場合は何もしない
      } else {
        let seconds = 0;
        timer = setInterval(() => {
          //第一引数の関数を第二引数のミリ秒ごとに実行するブラウザ組み込み関数
          seconds++;
          display.textContent = seconds;
          console.log(seconds);
        }, 1000);
        this.addMessage('開始');
      }
    });

    const stopButton = document.getElementsByClassName('stopButton')[0];
    stopButton.addEventListener('click', () => {
      if (timer !== null) {
        clearInterval(timer); // setIntervalの繰り返しを止めるブラウザ組み込み関数
        timer = null;
        this.addMessage('停止');
      }
    });
  }
  addMessage(message) {
    const messageElm = document.createElement('div'); // div要素を作成
    let now = new Date(); // 現在日時を格納したDateオブジェクトを作成
    messageElm.innerText = `${now.getHours()}時${now.getMinutes()}分${now.getSeconds()}秒${message}`; // メッセージを設定
    messageElm.classList = ['message']; // クラス名を設定
    this.logElm.appendChild(messageElm); // log要素の子要素として追加
  }
}
const options = {
  color: '#ffffff',
  backgroundColor: '#000000',
};
const stopWatch = new StopWatch(options);
stopWatch.init();

function testClass() {
  // オブジェクトとクラス(クラスはオブジェクトの設計図)
  const str = new String('Test');
  console.log(str.length); //文字数
  console.log(str.toUpperCase()); //大文字に変換

  class TextDecorator {
    constructor(name) {
      // インスタンス生成時に一度だけ呼ばれる特別なメソッド初期化に使う
      console.log('コンストラクタが呼ばれました');
      this.name = name; // インスタンスのプロパティ,td.nameでアクセスできる
    }
    decorate() {
      console.log('decorateメソッドが呼ばれました');
      return `***${this.name}***`;
    }
  }

  const td = new TextDecorator('JS!');
  console.log(td.name);
  const str2 = td.decorate();
  console.log(str2);
}
testClass();
// メソッドごとに引数用意しなくてもthis.xxのようにインスタンスのプロパティを利用できる
// クラスの継承によるメリットがある
