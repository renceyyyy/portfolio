/*!
 * Cursor-following character
 * ------------------------------------------------------------
 * Vanilla JS. Drop one or more <div class="char" data-sprite="...">
 * elements into the page and load this file with defer. Every
 * matching element is initialized automatically; you can also call
 * CursorCharacter.init(element, options) yourself.
 *
 * Sprite contract: one square image containing a 3 x 3 grid.
 * Cell order (left-to-right, top-to-bottom) is:
 *
 *   row 1:  0 up-left    1 up        2 up-right
 *   row 2:  3 left       4 center    5 right
 *   row 3:  6 down-left  7 down      8 down-right
 *
 * The sheet is never sliced. CSS uses background-size: 300% 300%
 * and this file only changes background-position between cells.
 */
(function (global) {
  'use strict';

  // -----------------------------------------------------------------
  // Sprite grid + direction mapping
  // -----------------------------------------------------------------

  var SPRITE_COLUMNS = 3;
  var SPRITE_ROWS = 3;

  var CELL = {
    UP_LEFT: 0,
    UP: 1,
    UP_RIGHT: 2,
    LEFT: 3,
    CENTER: 4,
    RIGHT: 5,
    DOWN_LEFT: 6,
    DOWN: 7,
    DOWN_RIGHT: 8,
  };

  /*
   * atan2(dy, dx) uses screen coordinates, where y grows downward.
   * Rounding that angle to the nearest 45 degrees produces these
   * eight sectors, starting at "right" and moving clockwise:
   *
   *   0 right, 1 down-right, 2 down, 3 down-left,
   *   4 left,  5 up-left,    6 up,   7 up-right
   *
   * This array is the only place that maps an angle to a cell.
   * Edit it if you rearrange the cells in the sprite sheet.
   */
  var CELL_FOR_SECTOR = [
    CELL.RIGHT, // 0deg
    CELL.DOWN_RIGHT, // 45deg
    CELL.DOWN, // 90deg
    CELL.DOWN_LEFT, // 135deg
    CELL.LEFT, // 180deg
    CELL.UP_LEFT, // 225deg (or -135deg)
    CELL.UP, // 270deg (or -90deg)
    CELL.UP_RIGHT, // 315deg (or -45deg)
  ];

  /*
   * background-position values for each cell. With a 300% x 300%
   * background, 0% / 50% / 100% line up exactly with the three
   * columns or rows. Built once so the 3 x 3 relationship is clear.
   */
  var CELL_POSITIONS = [];
  for (var row = 0; row < SPRITE_ROWS; row += 1) {
    for (var col = 0; col < SPRITE_COLUMNS; col += 1) {
      var x = (col / (SPRITE_COLUMNS - 1)) * 100;
      var y = (row / (SPRITE_ROWS - 1)) * 100;
      CELL_POSITIONS.push(x + '% ' + y + '%');
    }
  }

  // Used to nudge the character 1-2px toward the direction it just looked.
  var CELL_VECTORS = [
    [-1, -1], [0, -1], [1, -1],
    [-1, 0], [0, 0], [1, 0],
    [-1, 1], [0, 1], [1, 1],
  ];

  var DEFAULTS = {
    deadZone: 100, // px radius around the character's center
    idleDelay: 3000, // ms without pointer movement before centering
    boopDuration: 620, // ms the center frame is held after a boop
    popDistance: 2, // px translate on a frame change
  };

  // -----------------------------------------------------------------
  // Shared state
  // -----------------------------------------------------------------

  var instances = new Set();
  var resizeObserver = null;
  var frameQueued = false;
  var recenterQueued = false;
  var listenersAttached = false;
  var preloadedSprites = new Map();

  var pointer = {
    x: 0,
    y: 0,
    active: false,
  };

  var reduceMotion = global.matchMedia
    ? global.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  // -----------------------------------------------------------------
  // Helpers
  // -----------------------------------------------------------------

  function readNumber(value, fallback) {
    var number = Number.parseFloat(value);
    return Number.isFinite(number) && number >= 0 ? number : fallback;
  }

  function preloadSprite(url) {
    if (preloadedSprites.has(url) || typeof global.Image !== 'function') {
      return preloadedSprites.get(url) || null;
    }

    var image = new global.Image();
    image.decoding = 'async';
    image.src = url;
    if (typeof image.decode === 'function') {
      image.decode().catch(function () {
        /* The browser will still show the CSS background when it loads. */
      });
    }
    preloadedSprites.set(url, image);
    return image;
  }

  function recalcCenter(instance) {
    var rect = instance.el.getBoundingClientRect();

    // Hidden elements (display: none) have no meaningful center.
    if (rect.width === 0 && rect.height === 0) return;

    instance.centerX = rect.left + rect.width / 2;
    instance.centerY = rect.top + rect.height / 2;
  }

  function directionFor(instance, pointerX, pointerY) {
    var dx = pointerX - instance.centerX;
    var dy = pointerY - instance.centerY;

    // Dead zone: stay on the center cell while the pointer is close.
    if (dx * dx + dy * dy <= instance.deadZone * instance.deadZone) {
      return CELL.CENTER;
    }

    // Snap to the nearest of eight 45-degree sectors.
    var sector = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
    sector = ((sector % 8) + 8) % 8;
    return CELL_FOR_SECTOR[sector];
  }

  function setCell(instance, cell, animate) {
    if (instance.cell === cell) return;

    instance.cell = cell;
    instance.el.style.backgroundPosition = CELL_POSITIONS[cell];

    if (animate === false || reduceMotion.matches) return;

    // Nudge in the direction of the new frame, then let the
    // CSS keyframes bring it back to rest.
    var vector = CELL_VECTORS[cell];
    var length = Math.hypot(vector[0], vector[1]) || 1;
    instance.el.style.setProperty(
      '--char-pop-x',
      ((vector[0] / length) * DEFAULTS.popDistance).toFixed(2) + 'px'
    );
    instance.el.style.setProperty(
      '--char-pop-y',
      ((vector[1] / length) * DEFAULTS.popDistance).toFixed(2) + 'px'
    );

    // Restart the animation even if the previous pop is still running.
    instance.el.classList.remove('is-turning');
    void instance.el.offsetWidth;
    instance.el.classList.add('is-turning');

    global.clearTimeout(instance.turnTimer);
    instance.turnTimer = global.setTimeout(function () {
      instance.el.classList.remove('is-turning');
    }, 180);
  }

  function setSprite(instance, url) {
    if (!url || instance.spriteUrl === url) return;
    instance.spriteUrl = url;
    instance.el.style.backgroundImage = 'url(' + JSON.stringify(url) + ')';
  }

  function updateInstance(instance) {
    if (instance.destroyed) return;

    // The boop handler owns the frame while a reaction is showing.
    if (performance.now() < instance.boopUntil) return;

    if (!pointer.active || instance.idle) {
      setCell(instance, CELL.CENTER);
      return;
    }

    setCell(instance, directionFor(instance, pointer.x, pointer.y));
  }

  function scheduleFrame() {
    if (frameQueued) return;
    frameQueued = true;

    global.requestAnimationFrame(function () {
      frameQueued = false;
      instances.forEach(updateInstance);
    });
  }

  function scheduleRecenter() {
    if (recenterQueued) return;
    recenterQueued = true;

    global.requestAnimationFrame(function () {
      recenterQueued = false;
      instances.forEach(recalcCenter);
      scheduleFrame();
    });
  }

  // -----------------------------------------------------------------
  // Idle behavior
  // -----------------------------------------------------------------

  function armIdle(instance) {
    global.clearTimeout(instance.idleTimer);
    instance.idleTimer = global.setTimeout(function () {
      instance.idle = true;

      // If a boop is in progress, its own timer will restore the
      // correct frame when it ends.
      if (performance.now() >= instance.boopUntil) {
        setCell(instance, CELL.CENTER);
      }
    }, instance.idleDelay);
  }

  function centerEveryInstance() {
    instances.forEach(function (instance) {
      global.clearTimeout(instance.idleTimer);
      instance.idle = true;
      // A boop already holds the center frame; let its timer finish.
      if (performance.now() >= instance.boopUntil) {
        setCell(instance, CELL.CENTER);
      }
    });
  }

  // -----------------------------------------------------------------
  // Boop
  // -----------------------------------------------------------------

  function boop(instance) {
    if (instance.destroyed) return;

    instance.boopUntil = performance.now() + instance.boopDuration;

    if (instance.reactionsUrl) {
      // Swap to the reactions sheet and pick any of its nine cells.
      setSprite(instance, instance.reactionsUrl);
      instance.cell = null;
      var reactionCell = Math.floor(Math.random() * (SPRITE_COLUMNS * SPRITE_ROWS));
      instance.el.style.backgroundPosition = CELL_POSITIONS[reactionCell];
    } else {
      // No reactions sheet supplied: hold the viewer-facing center cell.
      setSprite(instance, instance.directionsUrl);
      setCell(instance, CELL.CENTER, false);
    }

    // The turn tiny-pop and boop should not fight over transform.
    global.clearTimeout(instance.turnTimer);
    instance.el.classList.remove('is-turning');

    global.clearTimeout(instance.boopTimer);
    instance.el.classList.remove('is-booped');

    if (!reduceMotion.matches) {
      void instance.el.offsetWidth; // restart the animation
      instance.el.classList.add('is-booped');
    }

    instance.boopTimer = global.setTimeout(function () {
      instance.boopUntil = 0;
      instance.el.classList.remove('is-booped');

      // Return to tracking after the reaction.
      setSprite(instance, instance.directionsUrl);
      instance.cell = null;
      updateInstance(instance);
    }, instance.boopDuration);
  }

  // -----------------------------------------------------------------
  // Pointer + touch tracking
  // -----------------------------------------------------------------

  function markPointerActivity(x, y) {
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;

    instances.forEach(function (instance) {
      instance.idle = false;
      armIdle(instance);
    });

    scheduleFrame();
  }

  function onPointerMove(event) {
    // Touch is handled by touchstart/touchmove below. Skipping it here
    // avoids firing twice on hybrid and mobile devices.
    if (event.pointerType === 'touch') return;
    markPointerActivity(event.clientX, event.clientY);
  }

  function onTouchStart(event) {
    if (!event.touches || event.touches.length !== 1) return;
    markPointerActivity(event.touches[0].clientX, event.touches[0].clientY);
  }

  function onTouchMove(event) {
    if (!event.touches || event.touches.length !== 1) return;
    markPointerActivity(event.touches[0].clientX, event.touches[0].clientY);
  }

  function onTouchEnd(event) {
    // Keep following while any finger is still down.
    if (event.touches && event.touches.length > 0) return;
    pointer.active = false;
    centerEveryInstance();
  }

  function onPointerGone() {
    pointer.active = false;
    centerEveryInstance();
  }

  function attachGlobalListeners() {
    if (listenersAttached) return;
    listenersAttached = true;

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // Recalculate every character center when layout or scroll changes.
    global.addEventListener('resize', scheduleRecenter, { passive: true });
    global.addEventListener('scroll', scheduleRecenter, {
      passive: true,
      capture: true, // also catches scrollable sections, not just window
    });

    if (global.visualViewport) {
      global.visualViewport.addEventListener('resize', scheduleRecenter, { passive: true });
      global.visualViewport.addEventListener('scroll', scheduleRecenter, { passive: true });
    }

    // Pointer left the page/window: rest on the center frame.
    document.addEventListener('mouseout', function (event) {
      if (!event.relatedTarget && !event.toElement) onPointerGone();
    }, { passive: true });
    global.addEventListener('blur', onPointerGone);

    // Web fonts can change inline text height, moving inline characters.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRecenter).catch(function () {
        /* ignore */
      });
    }
  }

  function observeSize(el) {
    if (!global.ResizeObserver) return;
    if (!resizeObserver) resizeObserver = new global.ResizeObserver(scheduleRecenter);
    resizeObserver.observe(el);
  }

  // -----------------------------------------------------------------
  // Public API
  // -----------------------------------------------------------------

  function initCharacter(el, options) {
    if (!el || el.nodeType !== 1) return null;
    if (el.__cursorCharacter) return el.__cursorCharacter;

    var sprite = el.getAttribute('data-sprite');
    if (!sprite) {
      if (global.console) {
        global.console.warn('[cursor-character] Missing data-sprite on', el);
      }
      return null;
    }

    options = options || {};

    var instance = {
      el: el,
      cell: null,
      spriteUrl: null,
      directionsUrl: null,
      reactionsUrl: null,
      centerX: 0,
      centerY: 0,
      deadZone: readNumber(
        options.deadZone !== undefined ? options.deadZone : el.dataset.deadZone,
        DEFAULTS.deadZone
      ),
      idleDelay: readNumber(
        options.idleDelay !== undefined ? options.idleDelay : el.dataset.idleDelay,
        DEFAULTS.idleDelay
      ),
      boopDuration: readNumber(
        options.boopDuration !== undefined
          ? options.boopDuration
          : el.dataset.boopDuration,
        DEFAULTS.boopDuration
      ),
      idle: false,
      boopUntil: 0,
      idleTimer: 0,
      turnTimer: 0,
      boopTimer: 0,
      destroyed: false,
    };

    // Accessible defaults. The HTML can and should override the label.
    if (!el.hasAttribute('role')) el.setAttribute('role', 'img');
    if (!el.hasAttribute('aria-label')) {
      el.setAttribute('aria-label', 'Mascot that follows your pointer. Press Enter or Space to boop.');
    }
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;

    // Resolve relative paths against the document so the images also
    // preload correctly when the page is inside a sub-folder.
    var reactions =
      options.reactions !== undefined
        ? options.reactions
        : el.getAttribute('data-reactions');
    var directionsUrl = new URL(sprite, document.baseURI).href;
    var reactionsUrl = reactions ? new URL(reactions, document.baseURI).href : null;

    instance.directionsUrl = directionsUrl;
    instance.reactionsUrl = reactionsUrl;

    preloadSprite(directionsUrl);
    if (reactionsUrl) preloadSprite(reactionsUrl);

    setSprite(instance, directionsUrl);
    el.style.backgroundSize = SPRITE_COLUMNS * 100 + '% ' + SPRITE_ROWS * 100 + '%';
    el.style.backgroundPosition = CELL_POSITIONS[CELL.CENTER];

    instance.cell = CELL.CENTER;

    var onClick = function () {
      boop(instance);
    };
    var onKeyDown = function (event) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'Spacebar'
      ) {
        event.preventDefault();
        if (!event.repeat) boop(instance);
      }
    };

    el.addEventListener('click', onClick);
    el.addEventListener('keydown', onKeyDown);
    instance.onClick = onClick;
    instance.onKeyDown = onKeyDown;

    recalcCenter(instance);
    observeSize(el);
    attachGlobalListeners();

    instances.add(instance);
    el.__cursorCharacter = instance;

    return instance;
  }

  function initAll(root) {
    var scope = root || document;
    var elements = [];

    if (scope.nodeType === 1 && scope.matches('[data-sprite]')) {
      elements.push(scope);
    }
    if (scope.querySelectorAll) {
      elements.push.apply(elements, scope.querySelectorAll('[data-sprite]'));
    }

    return elements.map(function (el) {
      return initCharacter(el);
    }).filter(Boolean);
  }

  function destroyCharacter(el) {
    var instance = el && el.__cursorCharacter;
    if (!instance) return;

    instance.destroyed = true;
    global.clearTimeout(instance.idleTimer);
    global.clearTimeout(instance.turnTimer);
    global.clearTimeout(instance.boopTimer);

    el.removeEventListener('click', instance.onClick);
    el.removeEventListener('keydown', instance.onKeyDown);
    if (resizeObserver) resizeObserver.unobserve(el);

    instances.delete(instance);
    delete el.__cursorCharacter;
  }

  global.CursorCharacter = {
    init: initCharacter,
    initAll: initAll,
    destroy: destroyCharacter,
    cells: CELL,
    cellPositions: CELL_POSITIONS,
    defaults: DEFAULTS,
  };

  // Auto-initialize any data-sprite element on the page.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initAll();
    }, { once: true });
  } else {
    initAll();
  }
})(window);
