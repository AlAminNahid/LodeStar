---
title: Animations
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A CSS **animation** plays a **sequence of style changes** by itself, with no hover or click needed. You describe the steps with **keyframes**, then attach them to an element. Use animations for loading spinners, attention-grabbing pulses, fade-ins when a page loads, and anything that moves on its own.

## Think of a flip book

A flip book is a series of pictures, and when you flick through them, the drawing moves. CSS animation is the same: you define a few **key pictures** (the keyframes), and the browser draws all the frames in between.

## Transition or animation?

| | Transition | Animation |
| --- | --- | --- |
| **Starts when** | A property **changes** (hover, class added) | It can start **by itself** (page load) |
| **Steps** | Just two: start and end | **Many** steps (keyframes) |
| **Repeats** | No | Yes, even forever |
| **Control** | Simple | Detailed: direction, delay, count |

If you only need "smoothly change from A to B when something happens", use a transition. For anything more complex, or anything that runs by itself, use an animation.

## Step 1: define the keyframes

```css
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

`@keyframes` gives the animation a **name** and lists its steps. You can use `from` and `to`, or percentages for more steps:

```css
@keyframes bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-30px); }
  100% { transform: translateY(0); }
}
```

## Step 2: attach it to an element

```css
.box {
  animation-name: bounce;
  animation-duration: 1s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
```

Or in the shorthand:

```css
.box { animation: bounce 1s ease-in-out infinite; }
```

The shorthand order is: name, duration, timing function, delay, iteration count, direction, fill mode. Two times are read as duration first, then delay.

## The animation properties

| Property | What it controls | Values |
| --- | --- | --- |
| `animation-name` | Which `@keyframes` to use | The name you chose |
| `animation-duration` | Length of one cycle | `2s`, `500ms` |
| `animation-timing-function` | The speed curve | `linear`, `ease`, `ease-in-out`, `steps(4)` |
| `animation-delay` | Wait before starting | `1s` |
| `animation-iteration-count` | How many times | `1`, `3`, `infinite` |
| `animation-direction` | Which way it plays | `normal`, `reverse`, `alternate` |
| `animation-fill-mode` | What styles apply before and after | `none`, `forwards`, `backwards`, `both` |
| `animation-play-state` | Running or paused | `running`, `paused` |

### Direction: `alternate`

With `alternate`, the animation plays forward, then backward, which makes a smooth back-and-forth with no jump:

```css
.pulse { animation: grow 1s ease-in-out infinite alternate; }

@keyframes grow {
  from { transform: scale(1); }
  to   { transform: scale(1.15); }
}
```

### Fill mode: what happens after it ends

By default, once an animation finishes, the element **snaps back** to its normal style. To keep the final state, use `forwards`:

```css
.message {
  opacity: 0;                          /* the normal style */
  animation: fade-in 0.6s ease forwards;   /* ends at opacity 1 and stays there */
}
```

`backwards` applies the first keyframe during the delay. `both` does both.

## Common animations

### A loading spinner

```html
<div class="spinner" aria-label="Loading"></div>
```

```css
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ddd;
  border-top-color: royalblue;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

`to` alone is enough, because the start is the element's normal state.

### A fade and slide in

```css
.hero-title {
  animation: slide-up 0.8s ease-out both;
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### Stepped movement (sprites and typing)

`steps(n)` jumps in discrete steps instead of smoothly, which is useful for sprite sheets and blinking cursors:

```css
.cursor { animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
```

## Performance and good taste

- Animate **`transform` and `opacity`** wherever possible. They are the cheapest. Animating `width`, `height`, `top` or `left` makes the browser redo the layout every frame.
- **Do not animate too many things at once.** It distracts and can slow down older phones.
- Make animations **meaningful**: guide attention, show progress, confirm an action. Skip animations that exist only to show off.
- Keep interface animations **short**. Looping ones should be subtle.

## Accessibility

Movement can cause real discomfort, dizziness or seizures for some people.

- **Respect reduced motion:**

```css
@media (prefers-reduced-motion: reduce) {
  .spinner, .pulse, .hero-title {
    animation: none;
  }
}
```

- **Never flash more than three times per second.**
- **Give users a way to pause** anything that moves for a long time and carries information.
- A spinner should come with a text label (for example, `aria-label` or visually hidden text), because the movement alone tells screen reader users nothing.

## Hooking into JavaScript

JavaScript can listen to animation events, such as `animationend`, to remove an element or start the next step:

```js
const box = document.querySelector(".message");
box.addEventListener("animationend", () => {
  console.log("The animation has finished");
});
```

## Common mistakes

- **Misspelling the name** so that `animation-name` does not match `@keyframes`. Nothing happens, with no error.
- **Forgetting the duration.** The default is `0s`, so nothing visible plays.
- **Expecting the final state to stay,** without `animation-fill-mode: forwards`.
- **Animating `display`.** It cannot be animated.
- **Animating layout properties** and wondering why it is janky.
- **Ignoring reduced motion.**
- **Infinite animations on large areas of the page,** which are tiring.

## Check yourself

A banner should fade in once when the page loads and stay visible. Which animation properties would you set to make it end at full opacity?
