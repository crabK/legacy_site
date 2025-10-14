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
  }
}
const headerHamburger = new Hamburger(document.getElementById('hamburger'));
headerHamburger.init();
