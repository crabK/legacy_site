'use strict';
class Hamburger {
  constructor(selector) {
    this.button = selector;
    this.nav = document.getElementById(
      this.button.getAttribute('aria-controls')
    );
    this.isOpen = false;
  }
  init() {
    this.button.setAttribute('aria-expanded', 'false');
    this.button.setAttribute('aria-label', 'メニューを開く');
    this.button.addEventListener('click', () => {
      this.toggle();
    });
    // キーボード操作
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isOpen) {
        this.toggle();
        this.button.focus();
      }
      if (event.key === 'Tab' && this.isOpen) {
        this.handleFocusTrap(event);
      }
    });
  }
  toggle() {
    this.isOpen = !this.isOpen;
    this.button.classList.toggle('is-open', this.isOpen);
    this.nav.classList.toggle('is-open', this.isOpen);
    this.button.setAttribute('aria-expanded', this.isOpen);
    this.button.setAttribute(
      'aria-label',
      this.isOpen ? 'メニューを閉じる' : 'メニューを開く'
    );
    if (this.isOpen) {
      const firstFocusableElement = this.nav.querySelector(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (firstFocusableElement) {
        firstFocusableElement.focus();
      }
    }
  }
  handleFocusTrap(event) {
    // メニューが全画面を覆う**モーダル（Modal）**として機能する場合にのみ必須。
    const focusableElements = this.nav.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) return;

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    // Shift + Tab (逆順移動)
    if (event.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        event.preventDefault();
      }
      // Tab (順方向移動)
    } else {
      if (document.activeElement === last) {
        first.focus();
        event.preventDefault();
      }
    }
  }
}
const headerHamburger = new Hamburger(document.getElementById('hamburger'));
headerHamburger.init();
/* ハンバーガーメニューの課題点はアクセシビリティ対策の内容が邪魔して簡潔に見えない点 */
// タブナビゲーション
// クリックしたらタブが切り替わる機能
// クリック判定を切り替えるtoggle
// クラスのつけ外し
// class TabNav {
//   constructor(rootElm) {
//     this.rootElm = rootElm;
//     this.button = rootElm.querySelectorAll('.tabBtn');
//     this.nav = rootElm.querySelectorAll('.tabContent');
//   }
//   init() {
//     this.button.addEventListener('click', (e) => {
//       for (let i = 0; i < this.button.length; i++) {
//         console.log(this.nav[i].id);
//         if (e.target.innerText === this.nav[i].id) {
//           console.log(this.nav.id);
//         }
//       }
//     });
//   }
// }
// new TabNav(document.getElementById('tabNav')).init();
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.tabBtn');
  const contents = document.querySelectorAll('.tabContent');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      // 1. 現在のアクティブ状態をリセット
      document.querySelector('.tabBtn.active').classList.remove('active');
      document.querySelector('.tabContent.active').classList.remove('active');
      document
        .querySelector('.tabContent:not(.hidden)')
        .classList.add('hidden'); // 以前のアクティブコンテンツを非表示にする

      // 2. 新しいタブをアクティブにする
      button.classList.add('active');

      // 3. 対応するコンテンツを表示する
      const targetId = button.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);

      targetContent.classList.add('active');
      targetContent.classList.remove('hidden');
    });
  });
});
// アコーディオンメニューの設計
// ボタン要素の取得
// メニュー要素の取得
// 開閉フラグ
// クリック判定
// クラスのつけ外し
// 30分で完成
class AccordionMenu {
  constructor(rootElm) {
    this.rootElm = rootElm;
    this.button = this.rootElm.querySelector('.accordion__btn');
    this.nav = this.rootElm.querySelector('.accordion__nav');
    this.flag = 0;
  }
  init() {
    this.button.addEventListener('click', () => {
      this.toggle();
    });
  }
  toggle() {
    if (this.flag === 0) {
      this.flag = 1;
    }
    this.button.classList.toggle('is-open');
    this.nav.classList.toggle('is-open');
  }
}
new AccordionMenu(document.getElementById('accordion')).init();
// 改善点
// aria属性
// visibilifyからdisplaynone
// 開閉処理をopenとcloseに分ける
// initだと名前が微妙
// 実行はdom読み込み終わってから
// クラスフィールド構文が使える

// カルーセル
// ボックスが左右に自動で移動するだけのものを作る
// 横スライドはアニメーションにする
// 無限スライドを想定
// root div ul li
// ulを横長にしてliの横幅ごとに右に移動
// 0からul-divのサイズで移動し一枚づつ見せる
// 二周してから初期値へ戻り違和感を消す
class Slider {
  constructor(rootElm) {
    this.rootElm = rootElm;
    this.viewArea = rootElm.querySelector('.slider__box');
    this.slideArea = rootElm.querySelector('.slider__list');
    this.slide = rootElm.querySelectorAll('.slider__item')[0];
    this.start = 0;
    this.totalMoveSize = 0;
  }
  init() {
    this.windowSize = this.viewArea.clientWidth;
    this.slideSize = this.slide.clientWidth;
    this.slideAreaSize = this.slideArea.clientWidth;
    this.maxMoveSize = this.slideAreaSize - this.windowSize + this.slideSize;
    this.oneMoveSize = this.slideSize;
    this.move();
    this.slideClone = this.slide.cloneNode('true');
    this.slideArea.appendChild(this.slideClone);
  }
  move() {
    setInterval(() => {
      this.totalMoveSize += this.oneMoveSize;
      if (this.totalMoveSize < this.maxMoveSize) {
        this.slideArea.style.transition = 'transform 0.6s';
        this.slideArea.style.transform = `translateX(-${this.totalMoveSize}px)`;
      } else if (this.totalMoveSize === this.maxMoveSize) {
        this.slideArea.style.transform = `translateX(-${this.totalMoveSize}px)`;
        this.totalMoveSize = 0;
        setTimeout(() => {
          this.slideArea.style.transition = 'none';
          this.slideArea.style.transform = `translateX(-${this.totalMoveSize}px)`;
        }, 1000);
      }
    }, 2000);
  }
}
new Slider(document.getElementById('slider')).init();
// startが邪魔;
// intarvalやtimeout、appendについて調べた
// 1時間以上かかった
