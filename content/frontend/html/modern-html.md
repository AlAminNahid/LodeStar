---
title: Modern HTML
reviewed: 2026-12-20
reviewEveryMonths: 6
---

HTML has grown a lot since its early days. Many things that once needed a lot of JavaScript, such as accordions, pop-up dialogs, responsive images and form checks, now have **built-in elements and attributes**. Using them gives you less code, better accessibility and often better performance.

## Think of appliances that come with the house

In the past, you had to build every cupboard and light switch yourself. Today the house comes with many of them already fitted, correctly wired and safe. Modern HTML is the same: before you write JavaScript for something, check whether HTML already does it.

> Browsers update often, and some features are newer than others. Before you depend on a very new feature, check its support on **MDN** or **caniuse.com**.

## `<details>` and `<summary>`: show and hide without JavaScript

```html
<details>
  <summary>What is your return policy?</summary>
  <p>You can return any item within 30 days.</p>
</details>
```

The `<summary>` is always visible. Clicking it opens or closes the rest. Add the `open` attribute to start it open. It works with the keyboard, and screen readers announce it as expandable. It is perfect for FAQs and "read more" sections.

## `<dialog>`: pop-ups

A modal is a box that appears over the page and must be dealt with first. Before, these were hard to build correctly. Now:

```html
<dialog id="confirm">
  <p>Delete this item?</p>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="delete">Delete</button>
  </form>
</dialog>

<button id="open">Delete…</button>

<script>
  const dialog = document.getElementById("confirm");
  document.getElementById("open").addEventListener("click", () => dialog.showModal());
</script>
```

- `dialog.showModal()` opens it as a **modal**: the page behind it is dimmed and cannot be interacted with, keyboard focus moves into the dialog, and the **Esc** key closes it.
- `dialog.close()` closes it. A `<form method="dialog">` closes the dialog when a button inside is pressed, and `dialog.returnValue` holds the button's `value`.
- You style the dimmed background with the CSS `::backdrop` selector.

## `<picture>`, `srcset` and `sizes`: responsive images

A phone needs a smaller image than a large monitor. Sending a huge image to everyone wastes data.

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 600px"
  alt="A mountain lake at dawn"
  width="800" height="533"
/>
```

- `srcset` lists the same image in different **widths** (`400w` means 400 pixels wide).
- `sizes` tells the browser how wide the image will be on the page, so it can choose the best file.

To serve **different formats**, or a **different crop** for different screens, use `<picture>`:

```html
<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Our team at work" width="1200" height="600" />
</picture>
```

The browser takes the first `<source>` it supports and falls back to the plain `<img>`. The `<img>` is **required**, and it carries the `alt` text.

## Lazy loading

Images and iframes far down the page do not need to be fetched until the user scrolls near them:

```html
<img src="gallery-5.jpg" alt="A street market" width="600" height="400" loading="lazy" />
<iframe src="https://example.com/map" title="Map" loading="lazy"></iframe>
```

Do **not** lazy-load the large image at the top of the page (the first thing users see), because that makes it appear *later*. Also keep `width` and `height` on images, so the page does not jump around as they load.

## `data-*` attributes: store your own data in HTML

You can attach custom information to any element, with names starting `data-`:

```html
<button class="buy" data-product-id="42" data-price="499">Add to cart</button>
```

JavaScript reads them through `dataset`, where `data-product-id` becomes `productId`:

```js
const button = document.querySelector(".buy");
console.log(button.dataset.productId);   // "42"
console.log(button.dataset.price);       // "499"
```

Values are always strings. They are handy for passing small bits of information from HTML to JavaScript and CSS. Do not put secrets in them: anyone can read them.

## More helpful built-in elements

```html
<!-- Suggestions while typing, but the user may still type anything -->
<input list="browsers" name="browser" />
<datalist id="browsers">
  <option value="Chrome"></option>
  <option value="Firefox"></option>
  <option value="Safari"></option>
</datalist>

<!-- A progress bar for a task, and a gauge for a value within a range -->
<progress value="70" max="100">70%</progress>
<meter value="0.6" min="0" max="1">60%</meter>

<!-- An element that is hidden from view and from assistive technology -->
<p hidden>You cannot see me.</p>

<!-- A reusable chunk of HTML that is not shown until JavaScript clones it -->
<template id="row">
  <tr><td></td><td></td></tr>
</template>
```

- `<progress>` shows how far a task has gone. `<meter>` shows a **measurement** in a known range (such as disk space used).
- `<template>` holds markup that the browser parses but does not display, which JavaScript can copy into the page many times.

## Form validation, one step further

You already know the attributes (`required`, `pattern`, `min`). The browser also lets JavaScript work with them:

```js
const email = document.querySelector("#email");

email.addEventListener("input", () => {
  if (email.validity.typeMismatch) {
    email.setCustomValidity("Please enter an address like name@example.com");
  } else {
    email.setCustomValidity("");           // an empty message means "valid"
  }
});
```

- `input.validity` tells you what is wrong (`valueMissing`, `typeMismatch`, `tooShort`, and more).
- `input.setCustomValidity("message")` sets your own error message. Pass an empty string to clear it.
- `form.checkValidity()` returns `true` or `false`, and `form.reportValidity()` also shows the messages.
- CSS can react with the `:invalid` and `:valid` selectors.
- Add `novalidate` to the `<form>` if you want to switch off the browser's own check and do it all yourself.

Remember: this is for **comfort**. The server must still check everything again.

## Newer ideas worth knowing

HTML keeps growing. Features such as the **`popover`** attribute (simple pop-up panels and menus without JavaScript) are being adopted by current browsers. Check their support before using them for something important. A good habit is to follow **MDN Web Docs** to see what is new.

## Good habits for modern HTML

- **Look for the built-in way first.** `<details>`, `<dialog>`, `<progress>` and validation attributes save code.
- **Always keep the fallbacks.** For example, the `<img>` inside `<picture>`.
- **Always provide `alt`, labels and keyboard access.** Native elements do much of this for you.
- **Test in more than one browser.**
- **Validate your HTML** with the W3C validator (validator.w3.org) to catch mistakes you cannot see.

## Common mistakes

- **Building a custom accordion or modal from `<div>` elements** when `<details>` or `<dialog>` already exist.
- **Lazy-loading the hero image,** which slows the first view.
- **Forgetting `width` and `height`,** which causes layout shifts.
- **Using `hidden` where you want to keep content available** to screen readers.
- **Trusting `data-*` or client-side validation** for anything secret or critical.
- **Using a brand-new feature** with no fallback.

## Check yourself

You want an FAQ where each question expands to show its answer, with no JavaScript. Which two elements do you use, and which one is always visible?
