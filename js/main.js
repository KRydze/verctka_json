/* ==========================================================================
   JSON Guide — основной скрипт
   Содержит:
   1. Бургер-меню (мобильная навигация)
   2. Выпадающее подменю "Языки"
   3. Аккордеон FAQ
   4. Кнопка "Копировать" у блоков кода
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. БУРГЕР-МЕНЮ
     Открывает/закрывает мобильную навигацию. Синхронизирует aria-expanded.
     ------------------------------------------------------------------------ */
  function initBurgerMenu() {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.main-nav');

    if (!burger || !nav) return;

    burger.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });

    // Закрываем меню при клике по ссылке (на мобильных)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          nav.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          burger.setAttribute('aria-label', 'Открыть меню');
        }
      });
    });

    // Сбрасываем состояние при ресайзе на десктоп
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. ВЫПАДАЮЩЕЕ ПОДМЕНЮ "ЯЗЫКИ"
     На десктопе работает по hover (через CSS), на мобильных — по клику.
     ------------------------------------------------------------------------ */
  function initSubmenu() {
    const triggers = document.querySelectorAll('.has-submenu > a');

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        // На мобильных предотвращаем переход по "#"
        if (window.innerWidth <= 768) {
          event.preventDefault();
          const parent = trigger.parentElement;
          const isOpen = parent.classList.toggle('is-open');
          trigger.setAttribute('aria-expanded', String(isOpen));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. АККОРДЕОН FAQ
     Переключает видимость ответов. Управляет aria-expanded и атрибутом hidden.
     ------------------------------------------------------------------------ */
  function initFaq() {
    const questions = document.querySelectorAll('.faq__question');

    questions.forEach(function (button) {
      button.addEventListener('click', function () {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        const answerId = button.getAttribute('aria-controls');
        const answer = document.getElementById(answerId);
        const item = button.closest('.faq__item');

        if (!answer) return;

        // Закрываем все остальные (опционально — "режим одного открытого")
        document.querySelectorAll('.faq__question').forEach(function (otherBtn) {
          if (otherBtn !== button) {
            otherBtn.setAttribute('aria-expanded', 'false');
            const otherId = otherBtn.getAttribute('aria-controls');
            const otherAnswer = document.getElementById(otherId);
            if (otherAnswer) otherAnswer.hidden = true;
            const otherItem = otherBtn.closest('.faq__item');
            if (otherItem) otherItem.classList.remove('is-open');
          }
        });

        // Переключаем текущий
        button.setAttribute('aria-expanded', String(!expanded));
        answer.hidden = expanded;
        item.classList.toggle('is-open', !expanded);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. КНОПКА "КОПИРОВАТЬ" У БЛОКОВ КОДА
     Автоматически добавляет кнопку к каждому <pre><code>.
     Использует Clipboard API с fallback на execCommand.
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    const blocks = document.querySelectorAll('pre');

    blocks.forEach(function (pre) {
      // Пропускаем, если уже есть кнопка
      if (pre.querySelector('.copy-btn')) return;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-btn';
      button.textContent = 'Копировать';
      button.setAttribute('aria-label', 'Скопировать код');

      button.addEventListener('click', async function () {
        const code = pre.querySelector('code');
        const text = code ? code.innerText : pre.innerText;

        try {
          await navigator.clipboard.writeText(text);
          button.textContent = '✓ Скопировано';
          button.classList.add('is-copied');
        } catch (error) {
          // Fallback для старых браузеров
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            document.execCommand('copy');
            button.textContent = '✓ Скопировано';
            button.classList.add('is-copied');
          } catch (err) {
            button.textContent = 'Ошибка';
          }
          document.body.removeChild(textarea);
        }

        setTimeout(function () {
          button.textContent = 'Копировать';
          button.classList.remove('is-copied');
        }, 2000);
      });

      pre.appendChild(button);
    });
  }

  /* ------------------------------------------------------------------------
     ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ
     Для ссылок вида <a href="#some-id">.
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        const href = link.getAttribute('href');
        if (href === '#' || href.length < 2) return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     ИНИЦИАЛИЗАЦИЯ
     Запускаем всё после загрузки DOM.
     ------------------------------------------------------------------------ */
  function init() {
    initBurgerMenu();
    initSubmenu();
    initFaq();
    initCopyButtons();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();