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

// フォトビュワー
// 複数の画像登録ができる仕組みで画像を一枚づつ表示する
// 前へ次へのボタンで画像を切り替える
// 画像表示から３秒立つと自動的に次の画像に切り替わる
// 登録された最後の画像まで表示したら最初の画像に戻る
// 画像のURL一覧があり画像への直接リンクが表示される
class PhotoViewer {
  constructor(rootElm, images) {
    this.rootElm = rootElm;
    this.images = images;
    this.currentIndex = 0;
  }
  init() {
    const frameElm = this.rootElm.querySelector('.frame');
    const image = this.images[this.currentIndex];
    frameElm.innerHTML = `
      <div>
        <img src="${image}">
      </div>
    `;

    const nextButton = this.rootElm.querySelector('.nextButton');
    nextButton.addEventListener('click', () => {
      this.next();
    });

    const prevButton = this.rootElm.querySelector('.prevButton');
    prevButton.addEventListener('click', () => {
      this.prev();
    });

    this.renderImageUrls();
    this.updatePhoto();
  }

  renderImageUrls() {
    const imagesElm = this.rootElm.querySelector('.images');
    let imageUrlsHtml = '';
    for (const image of this.images) {
      // ofは配列の要素を順番に取り出す
      imageUrlsHtml += `<li><a href="${image}" target="_blank">${image}</a></li>`;
    }
    imagesElm.innerHTML = imageUrlsHtml;
  }

  updatePhoto() {
    const frameElm = this.rootElm.querySelector('.frame');
    const imageIndex = this.currentIndex + 1;
    frameElm.innerHTML = `
        <div class="currentImage">
          <p>${imageIndex}枚目</p>
          <img src="${this.images[this.currentIndex]}">
        </div>
      `;
    this.startTimer();
  }

  startTimer() {
    if (this.timerKey) {
      clearTimeout(this.timerKey);
    }

    this.timerKey = setTimeout(() => {
      this.next();
    }, 3000);
  }

  next() {
    const lastIndex = this.images.length - 1;
    if (this.currentIndex === lastIndex) {
      this.currentIndex = 0;
    } else {
      this.currentIndex++;
    }
    this.updatePhoto();
  }

  prev() {
    const lastIndex = this.images.length - 1;
    if (this.currentIndex === 0) {
      this.currentIndex = lastIndex;
    } else {
      this.currentIndex--;
    }
    this.updatePhoto();
  }
}
const images = [
  'https://placehold.jp/150x150.png?text=1',
  'https://placehold.jp/150x150.png?text=2',
  'https://placehold.jp/150x150.png?text=3',
];
new PhotoViewer(document.getElementById('photoViewer'), images).init(); //略式

// スコープ
// グローバルスコープ
// ローカルスコープ
// クラス変数（static）
// インスタンス変数
// 関数スコープfunction(){var}
// ブロックスコープ{}

// varではなくlet,constを使うと関数スコープからブロックスコープになる

// ・・等価演算子(==)と厳密等価演算子(===)型による違い

// thisはオブジェクト指向の重要なキーワード
// メソッドの中で使うとそのメソッドを呼び出したオブジェクトを指す
// 関数の中で使うとグローバルオブジェクトを指す(ブラウザではwindowオブジェクト)
// アロー関数の中で使うと外側のthisを継承する
// callやapply、bindでthisを明示的に指定できるobj1.init.call(obj2),obj1.init.apply(obj[]),const f = obj1.init.bind(obj2);f();

undefined; // 未定義の値
// 初期化されていない変数の値やオブジェクトに存在しないプロパティにアクセスした場合の値
// return文のない関数の戻り値や引数の省略された値のデフォルト値

//node.jsの基礎
// jaの実行環境
// npmの--save-devは本番では使わない開発環境でのみ使う
// パッケージの呼び出しはrequire('パッケージ名')

// ajax
// 通信オブジェクトを利用してサーバーと非同期通信を行う
// fetch APIを利用する(ほかにもXMLHttpRequestなどがある)
// json javascript Object Notation
const jsonStr = JSON.stringify({ name: 'taro', age: 20 }); // オブジェクトをJSON文字列に変換
console.log(jsonStr);
const obj = JSON.parse(jsonStr); // JSON文字列をオブジェクトに変換
console.log(obj);

async function displayMessage() {
  const response = await fetch('hello.json'); // fetchはPromiseオブジェクトを返す
  const data = await response.json(); // レスポンスボディをJSONとしてパースする(objectを返す)
  const messageElm = document.getElementById('message');
  messageElm.textContent = data.messages;
}
displayMessage();

// 都道府県を選択すると市区町村が変化するセレクトボックス
class AreaSelector {
  constructor(rootElm) {
    this.rootElm = rootElm;
    this.prefObj = [];
    this.cityObj = [];
    this.prefCode = null;
  }
  async init() {
    await this.updatePref();
    await this.updateCity();
  }
  async getPrefs() {
    const prefResponse = await fetch('prefecture.json');
    return await prefResponse.json();
  }
  async getCities(prefCode) {
    const cityResponse = await fetch(`cities/${prefCode}.json`);
    return await cityResponse.json();
  }
  async updatePref() {
    this.prefObj = await this.getPrefs();
    this.prefCode = this.prefObj[0].code;
    this.createPrefOptionsHtml();
  }
  async updateCity() {
    this.cityObj = await this.getCities(this.prefCode);
    this.createCityOptionsHtml();
  }
  createPrefOptionsHtml() {
    const prefSelectorElm = this.rootElm.querySelector('.prefectures');
    prefSelectorElm.innerHTML = this.toOptionsHtml(this.prefObj);

    prefSelectorElm.addEventListener('change', (event) => {
      this.prefCode = event.target.value;
      this.updateCity();
    });
  }
  createCityOptionsHtml() {
    const citySelectorElm = this.rootElm.querySelector('.cities');
    citySelectorElm.innerHTML = this.toOptionsHtml(this.cityObj);
  }

  toOptionsHtml(records) {
    return records
      .map((record) => {
        // 配列の各要素に対して関数を実行し、その結果からなる新しい配列を生成
        return `<option value="${record.code}" name="${record.name}">${record.name}</option>`;
      })
      .join('');
  }
}

const areaSelector = new AreaSelector(
  document.getElementById('areaSelector')
).init();

// CORS cross-origin resource sharing
// 異なるオリジン間でのリソース共有を可能にする仕組み、サーバー側で設定する
// オリジンとはスキーム、ホスト、ポートの組み合わせ
// 同一オリジンポリシー
// セキュリティ上の制約で、異なるオリジン間でのリソース共有を禁止する仕組み
// 例えば、あるサイトが別のサイトのAPIにアクセスしてデータを取得しようとすると、CORSポリシーに違反するため、ブラウザはそのリクエストをブロックします。

// 無名関数
// 無名関数は変数に格納したり、関数の引数として渡したりできる
// アロー関数で表現できる
// constで関数を定義すると同名の関数を定義できないのでバグを防止できる

// 即時関数
// ES6以降はあまり使われない
(function () {
  console.log('即時関数が実行されました');
})();

// クロージャー
// 関数とその関数が定義された環境の組み合わせ
// 外側の関数の変数を内側の関数が参照できる
function createCounter() {
  let count = 0; // 外側の関数の変数
  return function () {
    // 内側の関数
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter());

// 例外
try {
  unknownFunction();
} catch (e) {
  // console.error(e);
} finally {
  console.log('終了');
}
// tryで囲んだ中で例外が発生した場合catchに処理が移る
// finallyは例外の有無にかかわらず最後に実行される
// throwで例外を発生させることもできるが、熟練者向け
function divide(a, b) {
  if (b === 0) {
    throw new Error('0で割ることはできません');
  }
  return a / b;
}
try {
  console.log(divide(10, 2));
  console.log(divide(10, 0));
} catch (e) {
  console.error(e.message);
}
//エラー用のクラスを継承して独自の例外クラスを作成することもできるらしい
class InputError extends Error {
  // extendsとは継承の意味
  constructor(message) {
    super(message);
    this.name = 'ZeroDivisionError';
  }
}
//プリミティブ型オブジェクト型
// プリミティブ型はstring,number,boolean,null,undefined,symbol,bigint
// オブジェクト型はobject,array,function,date,regexpなど
// プリミティブ型は値そのものを扱うが、オブジェクト型は参照を扱う
// プリミティブ型は==と===で同じ意味になるが、オブジェクト型は===でないと同じにならない
// lmmutable(不変)なのはプリミティブ型、mutable(可変)なのはオブジェクト型
// 7章から読み直すべき

// 非同期処理を待つasync/awaitエイシンク
// Promiseオブジェクトを返す関数の前にasyncをつける（es5まではpromiseで書いていた）
// fetch().then.(アロー関数);
function fetchHello() {
  const promise = fetch('hello.json');
  const onFulfilled = (data) => {
    console.log('データを取得しました', data);
  };

  const onRejected = (error) => {
    console.error('データの取得に失敗しました', error);
  };

  return promise.then(onFulfilled, onRejected); // thenは成功時と失敗時のコールバックを登録する
  // thenはPromiseオブジェクトを返すのでチェーンできる
}
fetchHello();
// promiseに対応しているfetchなどの処理以外はPromiseオブジェクトを返すようにラップする必要がある
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}
wait(1000)
  .then(() => {
    console.log('1秒経過しました');
  })
  .catch((error) => {
    console.error('エラーが発生しました', error);
  });
// 複数の非同期処理をまとめて待つPromise.all
const promise1 = wait(1000);
const promise2 = fetch('hello.json');
Promise.all([promise1, promise2])
  .then((results) => {
    console.log('すべての処理が完了しました', results);
  })
  .catch((error) => {
    console.error('いずれかの処理が失敗しました', error);
  });
