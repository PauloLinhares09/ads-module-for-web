/* global URLSearchParams */
(function () {
  'use strict';

  var ADS_MODULE_VERSION = '1.0.0';

  var STRINGS = {
    pt: {
      missingMedia: 'Configure mediaType e mediaSrc na URL.',
      invalidType: 'mediaType inválido.',
      htmlCors:
        'Não foi possível carregar HTML: use arquivo na mesma origem (mesmo domínio/pasta).',
      htmlFail: 'Falha ao carregar o HTML do anúncio.',
      iframeBlocked:
        'Esta página não pode ser exibida aqui (X-Frame-Options ou CSP). Use imagem ou vídeo local.',
      closeReady: 'Você pode fechar agora.',
      closeAria: 'Fechar anúncio',
      unmute: 'Ativar som',
    },
    en: {
      missingMedia: 'Set mediaType and mediaSrc in the URL.',
      invalidType: 'Invalid mediaType.',
      htmlCors:
        'Could not load HTML: use a same-origin file (same site folder).',
      htmlFail: 'Failed to load ad HTML.',
      iframeBlocked:
        'This page cannot be embedded (X-Frame-Options or CSP). Use local image or video.',
      closeReady: 'You may close now.',
      closeAria: 'Close ad',
      unmute: 'Unmute',
    },
  };

  function parseBool(value, defaultValue) {
    if (value === null || value === '') return defaultValue;
    var v = String(value).toLowerCase();
    if (v === 'true' || v === '1' || v === 'yes') return true;
    if (v === 'false' || v === '0' || v === 'no') return false;
    return defaultValue;
  }

  function parseConfig() {
    var params = new URLSearchParams(window.location.search);
    var closeAfter = parseInt(params.get('closeAfter') || '30', 10);
    if (Number.isNaN(closeAfter)) closeAfter = 30;
    closeAfter = Math.max(0, Math.min(120, closeAfter));

    var locale = params.get('locale') === 'en' ? 'en' : 'pt';
    var closeStyle = (params.get('closeStyle') || 'both').toLowerCase();
    if (['x', 'label', 'both'].indexOf(closeStyle) === -1) closeStyle = 'both';

    return {
      version: ADS_MODULE_VERSION,
      closeAfter: closeAfter,
      showCountdown: parseBool(params.get('showCountdown'), true),
      countdownLabel: params.get('countdownLabel') || 'Fechar em {s} s',
      closeStyle: closeStyle,
      closeLabel: params.get('closeLabel') || 'Fechar',
      mediaType: (params.get('mediaType') || '').toLowerCase(),
      mediaSrc: params.get('mediaSrc') || '',
      videoAutoplay: parseBool(params.get('videoAutoplay'), true),
      videoControls: parseBool(params.get('videoControls'), false),
      overlayColor: params.get('overlayColor') || '#000000',
      locale: locale,
    };
  }

  function t(cfg, key) {
    var pack = STRINGS[cfg.locale] || STRINGS.pt;
    return pack[key] || STRINGS.pt[key] || key;
  }

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }

  function resolveMediaUrl(src) {
    if (!src) return '';
    try {
      return new URL(src, window.location.href).href;
    } catch (e) {
      return src;
    }
  }

  function renderMedia(cfg, stage, errorEl) {
    if (!cfg.mediaType || !cfg.mediaSrc) {
      showError(errorEl, t(cfg, 'missingMedia'));
      return;
    }

    var url = resolveMediaUrl(cfg.mediaSrc);

    if (cfg.mediaType === 'image') {
      var img = document.createElement('img');
      img.src = url;
      img.alt = '';
      img.decoding = 'async';
      stage.appendChild(img);
      return;
    }

    if (cfg.mediaType === 'video') {
      var video = document.createElement('video');
      video.src = url;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.controls = cfg.videoControls;
      if (cfg.videoAutoplay) {
        video.autoplay = true;
        video.muted = true;
        video.defaultMuted = true;
      }
      stage.appendChild(video);

      var unmuteBtn = document.getElementById('ads-unmute');
      if (unmuteBtn && cfg.videoAutoplay) {
        unmuteBtn.textContent = t(cfg, 'unmute');
        video.addEventListener('play', function () {
          if (video.muted) unmuteBtn.hidden = false;
        });
        unmuteBtn.addEventListener('click', function () {
          video.muted = false;
          unmuteBtn.hidden = true;
        });
      }

      if (cfg.videoAutoplay) {
        var tryPlay = video.play();
        if (tryPlay && typeof tryPlay.catch === 'function') {
          tryPlay.catch(function () {
            if (unmuteBtn) unmuteBtn.hidden = false;
          });
        }
      }
      return;
    }

    if (cfg.mediaType === 'html') {
      fetch(url, { credentials: 'same-origin' })
        .then(function (res) {
          if (!res.ok) throw new Error('http');
          return res.text();
        })
        .then(function (html) {
          var wrap = document.createElement('div');
          wrap.className = 'ads-html-wrap';
          wrap.innerHTML = html;
          stage.appendChild(wrap);
        })
        .catch(function () {
          showError(errorEl, t(cfg, 'htmlCors'));
        });
      return;
    }

    if (cfg.mediaType === 'iframe') {
      var frame = document.createElement('iframe');
      frame.className = 'ads-inner-frame';
      frame.src = url;
      frame.title = 'Anúncio';
      frame.setAttribute(
        'sandbox',
        'allow-scripts allow-same-origin allow-popups allow-forms allow-presentation'
      );
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.addEventListener('error', function () {
        showError(errorEl, t(cfg, 'iframeBlocked'));
      });
      stage.appendChild(frame);
      return;
    }

    showError(errorEl, t(cfg, 'invalidType'));
  }

  function postClosed(cfg) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: 'ads-module:closed', version: cfg.version },
          '*'
        );
      }
    } catch (e) {
      /* ignore */
    }
  }

  function startCountdown(cfg, elements) {
    var remaining = cfg.closeAfter;
    var wrap = elements.closeWrap;
    var btn = elements.closeBtn;
    var countdownEl = elements.countdownEl;
    var unlocked = remaining <= 0;

    function fmtLabel(sec) {
      return cfg.countdownLabel.replace(/\{s\}/g, String(sec));
    }

    function unlockClose() {
      unlocked = true;
      wrap.classList.remove('ads-close-wrap--locked');
      wrap.classList.add('ads-close-wrap--ready', 'ads-close-wrap--pulse');
      btn.disabled = false;
      btn.setAttribute('aria-disabled', 'false');
      btn.setAttribute('aria-label', t(cfg, 'closeAria'));
      if (cfg.showCountdown) {
        countdownEl.textContent = t(cfg, 'closeReady');
      }
      btn.focus();
    }

    function tick() {
      if (unlocked) return;
      if (remaining > 0) {
        if (cfg.showCountdown) {
          countdownEl.textContent = fmtLabel(remaining);
        } else {
          countdownEl.textContent = '';
        }
        remaining -= 1;
        window.setTimeout(tick, 1000);
      } else {
        unlockClose();
      }
    }

    if (unlocked) {
      unlockClose();
    } else {
      tick();
    }
  }

  function onClose(cfg) {
    postClosed(cfg);
    document.body.innerHTML = '';
    document.body.style.background = 'transparent';
  }

  function applyChrome(cfg, root, closeWrap) {
    root.style.setProperty('--ads-overlay', cfg.overlayColor);
    document.documentElement.lang = cfg.locale === 'en' ? 'en' : 'pt-BR';

    var labelEl = document.getElementById('ads-close-label');
    var xEl = document.getElementById('ads-close-x');
    if (labelEl) labelEl.textContent = cfg.closeLabel;

    closeWrap.classList.add('ads-close-style-' + cfg.closeStyle);

    if (!cfg.showCountdown && cfg.closeAfter > 0) {
      var countdownEl = document.getElementById('ads-chrome-label');
      if (countdownEl) countdownEl.textContent = '…';
    }
  }

  function init() {
    var cfg = parseConfig();
    var root = document.getElementById('ads-root');
    var stage = document.getElementById('ads-stage');
    var errorEl = document.getElementById('ads-error');
    var closeWrap = document.getElementById('ads-close-wrap');
    var closeBtn = document.getElementById('ads-close-btn');
    var countdownEl = document.getElementById('ads-chrome-label');

    if (!root || !stage || !closeBtn || !closeWrap) return;

    root.hidden = false;
    applyChrome(cfg, root, closeWrap);
    renderMedia(cfg, stage, errorEl);

    closeBtn.addEventListener('click', function () {
      if (closeBtn.disabled) return;
      onClose(cfg);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (closeBtn.disabled) {
        ev.preventDefault();
        return;
      }
      onClose(cfg);
    });

    startCountdown(cfg, {
      closeWrap: closeWrap,
      closeBtn: closeBtn,
      countdownEl: countdownEl,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.ADS_MODULE_VERSION = ADS_MODULE_VERSION;
})();