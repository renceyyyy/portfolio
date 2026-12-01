# Cursor-following character

A tiny vanilla JS mascot that uses a 3 x 3 sprite sheet. It follows the
pointer, snaps to eight directions, has a dead zone, returns to center after
3 seconds of no movement, and can be booped with a click, tap, Enter, or Space.

No build step and no framework. Files:

- `beru-directions.webp` — the 3 x 3 direction sprite sheet
- `beru-reactions.webp` — the optional 3 x 3 boop-reaction sheet
- `cursor-character.css` — component styles, pop and boop animations
- `cursor-character.js` — pointer tracking, direction mapping, idle timer
- `demo.html` — runnable demo with a fixed and an inline character

## 1. Put the files in place

Copy the whole `mascot` folder into your site's public root:

```text
public/mascot/beru-directions.webp
public/mascot/beru-reactions.webp
public/mascot/cursor-character.css
public/mascot/cursor-character.js
```

Laravel:

```text
public/mascot/beru-directions.webp
public/mascot/beru-reactions.webp
```

Vite / static HTML:

```text
public/mascot/beru-directions.webp
public/mascot/beru-reactions.webp
```

Then reference the sprite with the correct public URL. The JavaScript resolves
relative paths against the current document, so both of these work:

```html
data-sprite="/mascot/beru-directions.webp"
data-sprite="./mascot/beru-directions.webp"
```

In a Blade template you can use:

```blade
data-sprite="{{ asset('mascot/beru-directions.webp') }}"
```

## 2. Markup

Floating in the bottom-right corner:

```html
<div
  class="char char--fixed"
  data-sprite="/mascot/beru-directions.webp"
  data-reactions="/mascot/beru-reactions.webp"
  data-dead-zone="110"
  style="--char-size: clamp(96px, 12vw, 136px)"
  role="img"
  tabindex="0"
  aria-label="Beru, a chibi dark-purple mascot, who turns to follow your pointer. Press Enter or Space to boop him."
></div>
```

Inline inside a section:

```html
<div
  class="char char--inline"
  data-sprite="/mascot/beru-directions.webp"
  data-reactions="/mascot/beru-reactions.webp"
  data-dead-zone="90"
  style="--char-size: 150px"
  role="img"
  tabindex="0"
  aria-label="Beru, a chibi dark-purple mascot, looking around. Press Enter or Space to boop him."
></div>
```

The only difference is `char--fixed` versus `char--inline`.

## 3. Load the CSS and JS

Put this in `<head>` so the sheet is fetched before it is needed:

```html
<link
  rel="preload"
  href="/mascot/beru-directions.webp"
  as="image"
  type="image/webp"
/>
<link
  rel="preload"
  href="/mascot/beru-reactions.webp"
  as="image"
  type="image/webp"
/>
<link rel="stylesheet" href="/mascot/cursor-character.css" />
```

Put this before `</body>`:

```html
<script src="/mascot/cursor-character.js" defer></script>
```

The script auto-initializes every element that has `data-sprite`. You can also
initialize manually:

```html
<script>
  // After the element exists:
  const el = document.querySelector('.char');
  CursorCharacter.init(el, {
    deadZone: 100,
    reactions: '/mascot/beru-reactions.webp', // optional
  });

  // Or every matching element under a root:
  CursorCharacter.initAll(document);
</script>
```

Multiple characters are supported; give each one its own `data-sprite` and
`--char-size`.

## 4. How to change the dead zone

The dead zone is a radius in pixels measured from the character's center. The
default is `100`.

Set it per character with a data attribute:

```html
data-dead-zone="120"
```

Or when initializing:

```js
CursorCharacter.init(el, { deadZone: 90 });
```

Or change the global default near the top of `cursor-character.js`:

```js
var DEFAULTS = {
  deadZone: 100,
  idleDelay: 3000,
  boopDuration: 620,
  popDistance: 2,
};
```

## 5. How to change the size

Set the `--char-size` custom property:

```html
<div class="char" style="--char-size: 160px"></div>
```

Responsive example:

```html
<div class="char" style="--char-size: clamp(96px, 12vw, 136px)"></div>
```

The CSS sets both `width` and `height` from the same variable, so the element is
always square and does not shift when the image loads. The sheet itself is a
single background image with `background-size: 300% 300%`; no slicing needed.

## 6. Direction-to-cell mapping

Cells are numbered left-to-right, top-to-bottom:

```text
row 1:  0 up-left    1 up        2 up-right
row 2:  3 left       4 center    5 right
row 3:  6 down-left  7 down      8 down-right
```

`atan2(dy, dx)` uses screen coordinates (y grows downward), so the eight
sectors starting at "right" are:

```text
0 right, 1 down-right, 2 down, 3 down-left,
4 left,  5 up-left,    6 up,   7 up-right
```

The mapping lives in one array in `cursor-character.js`:

```js
var CELL_FOR_SECTOR = [
  CELL.RIGHT,      // 0deg
  CELL.DOWN_RIGHT, // 45deg
  CELL.DOWN,       // 90deg
  CELL.DOWN_LEFT,  // 135deg
  CELL.LEFT,       // 180deg
  CELL.UP_LEFT,    // 225deg
  CELL.UP,         // 270deg
  CELL.UP_RIGHT,   // 315deg
];
```

If you rearrange the sprite sheet, change that array. Background positions are
generated from the 3 x 3 grid, so you do not need to touch them.

## 7. Behavior notes

- Updates are throttled with `requestAnimationFrame`; the background only
  changes when the direction actually changes.
- The center is recalculated on resize, scroll, and `ResizeObserver` changes.
- Pointer movement resets a 3-second idle timer. When it expires, the center
  frame returns.
- Touch devices use `touchstart` / `touchmove`; lifting the finger returns to
  the center frame.
- Click or tap triggers a squash-and-bounce boop. If `data-reactions` is set, it
  shows a random reaction cell; otherwise it holds the center frame briefly.
- `prefers-reduced-motion: reduce` disables the pop, bounce, and transition.
- The element is focusable and responds to Enter and Space. It has
  `role="img"` plus an `aria-label`; edit the label to describe your character.
- Both sprite sheets are preloaded with `<link rel="preload">` and `new Image()`.

## 8. Laravel Blade example

```blade
{{-- resources/views/partials/mascot.blade.php --}}
<link
  rel="preload"
  href="{{ asset('mascot/beru-directions.webp') }}"
  as="image"
  type="image/webp"
/>
<link
  rel="preload"
  href="{{ asset('mascot/beru-reactions.webp') }}"
  as="image"
  type="image/webp"
/>
<link rel="stylesheet" href="{{ asset('mascot/cursor-character.css') }}" />

<div
  class="char char--fixed"
  data-sprite="{{ asset('mascot/beru-directions.webp') }}"
  data-reactions="{{ asset('mascot/beru-reactions.webp') }}"
  data-dead-zone="110"
  style="--char-size: clamp(96px, 12vw, 136px)"
  role="img"
  tabindex="0"
  aria-label="Beru, a chibi dark-purple mascot, who turns to follow your pointer. Press Enter or Space to boop him."
></div>

<script src="{{ asset('mascot/cursor-character.js') }}" defer></script>
```
