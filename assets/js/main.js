/* 上海父与母科技有限公司 · 官网交互 */
(function () {
  'use strict';

  /* 吸顶阴影 */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) nav.classList.add('is-stuck');
      else nav.classList.remove('is-stuck');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 移动端菜单 */
  var burger = document.querySelector('.burger');
  var mobile = document.querySelector('.mobile-menu');
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      var open = mobile.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobile.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        mobile.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 滚动进场 */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 当前页高亮 */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlink, .mobile-menu a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href) return;
    var name = href.split('/').pop();
    if (name === path || (path === 'index.html' && name === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* 咨询表单：前端校验 + 本地反馈（生产环境请接后端接口） */
  var form = document.getElementById('contactForm');
  if (form) {
    var note = document.getElementById('formNote');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var required = form.querySelectorAll('[required]');
      var missing = [];
      required.forEach(function (el) {
        if (el.type === 'checkbox' ? !el.checked : !el.value.trim()) {
          missing.push(el);
          el.style.outline = '2px solid #8a1c1c';
        } else {
          el.style.outline = '';
        }
      });
      var email = form.querySelector('#email');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value)) {
        missing.push(email);
        email.style.outline = '2px solid #8a1c1c';
      }
      if (missing.length) {
        note.className = 'form__note err';
        note.textContent = '请补全标注 * 的必填项，并确认邮箱格式正确。';
        missing[0].focus();
        return;
      }
      /* 演示态：真实部署时替换为 fetch('/api/contact', {...}) */
      note.className = 'form__note ok';
      note.textContent = '已收到您的信息，我们的技术工程师会在 1 个工作日内与您联系。';
      form.reset();
    });
  }

  /* 年份 */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
