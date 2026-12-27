# Profile Pop-Out Photo: Reusable Design Prompt

## 1. Prompt (copy and paste into any AI / give to a developer)

> Create a circular profile photo with a "pop-out" hover effect for a website's About / founder section, using only HTML and CSS (no libraries).
>
> **Image preparation**
> - Take the person's portrait and remove the background so only the person remains, saved as a transparent WebP or PNG (head-and-shoulders, with a little space above the head).
>
> **Resting state**
> - Show a circle (default 240px diameter, set by one CSS variable `--d` so it can be resized).
> - The circle has a 4px gradient ring (brand colours, e.g. violet `#6c5cff` to teal `#00d4b4`), two soft outer halo rings made with `box-shadow`, and a soft radial-gradient fill inside (e.g. light blue `#9cc8f0` to `#3f6fb0`) that acts as the photo background.
> - The cut-out person sits on top of the circle, bottom-aligned and centred, about 92% of the circle's width, so at rest the whole figure fits inside the circle and it looks like a normal round profile photo.
>
> **Hover / focus state ("pop-out")**
> - When the cursor touches the circle (also on keyboard focus and on tap on mobile), the person scales up to about 1.45x from the bottom-centre (`transform-origin: 50% 100%`), so the head and shoulders rise out of the top of the circle and appear larger.
> - The lower body must stay clipped to the circle's round edge, so it looks like the person is stepping out of the frame. Do this with a CSS mask on a wrapper around the image: one layer is a rectangle as wide as the circle covering everything above the circle's centre line; the other layer is a radial-gradient circle matching the circle exactly. The mask wrapper does not scale; only the image inside it scales.
> - Add a drop-shadow to the person and make the ring glow brighter (bigger, stronger box-shadow halos).
> - Use a springy easing for the grow: `transition: transform .55s cubic-bezier(.34,1.45,.5,1)`.
>
> **Leaving**
> - When the cursor leaves, everything smoothly returns to the resting state.
>
> **Details**
> - Make the circle focusable (`tabindex="0"`) with an `aria-label` and give the image a proper `alt` text.
> - Parent containers must not use `overflow: hidden`, so the head can rise above the card.
> - Respect `prefers-reduced-motion` by turning the animation off.
> - Must work on mobile; the circle size can shrink by changing `--d`.

---

## 2. Reference code (working implementation)

### HTML
```html
<div class="pop" tabindex="0" aria-label="Your Name, Founder">
  <div class="pop-ring"></div>
  <div class="pop-fig">
    <img src="images/person-cutout.webp" alt="Your Name, Founder">
  </div>
</div>
```

### CSS
```css
.pop{--d:240px;position:relative;width:var(--d);height:var(--d);margin:0 auto 26px;cursor:pointer;outline:0;z-index:2}

/* gradient ring + soft blue fill + halos */
.pop-ring{position:absolute;inset:0;border-radius:50%;
  background:linear-gradient(135deg,#6c5cff,#00d4b4);
  box-shadow:0 0 0 10px rgba(108,92,255,.15),0 0 0 22px rgba(0,212,180,.07);
  transition:box-shadow .5s}
.pop-ring::after{content:"";position:absolute;inset:4px;border-radius:50%;
  background:radial-gradient(circle at 50% 35%,#9cc8f0,#5a8fd0 70%,#3f6fb0)}

/* mask wrapper: open above the circle's centre, round below it */
.pop-fig{position:absolute;left:50%;bottom:0;
  width:calc(var(--d) + 200px);height:calc(var(--d) + 180px);
  transform:translateX(-50%);pointer-events:none;
  -webkit-mask:
    linear-gradient(#000 0 0) top/calc(var(--d) - 8px) calc(100% - var(--d)/2) no-repeat,
    radial-gradient(circle calc(var(--d)/2 - 4px) at 50% calc(100% - var(--d)/2),#000 99%,#0000 100%);
          mask:
    linear-gradient(#000 0 0) top/calc(var(--d) - 8px) calc(100% - var(--d)/2) no-repeat,
    radial-gradient(circle calc(var(--d)/2 - 4px) at 50% calc(100% - var(--d)/2),#000 99%,#0000 100%)}

/* the cut-out person */
.pop-fig img{position:absolute;left:50%;bottom:0;width:calc(var(--d) * .92);height:auto;
  transform:translateX(-50%) scale(1);transform-origin:50% 100%;
  transition:transform .55s cubic-bezier(.34,1.45,.5,1),filter .55s}

/* pop-out */
.pop:hover .pop-fig img,
.pop:focus-visible .pop-fig img{
  transform:translateX(-50%) scale(1.45);
  filter:drop-shadow(0 18px 28px rgba(0,0,0,.55))}
.pop:hover .pop-ring,
.pop:focus-visible .pop-ring{
  box-shadow:0 0 0 12px rgba(108,92,255,.28),0 0 0 28px rgba(0,212,180,.12),0 0 60px rgba(108,92,255,.5)}

@media (prefers-reduced-motion:reduce){.pop *{transition:none!important}}
```

### Customising
| What | Where |
|---|---|
| Circle size | `--d` on `.pop` (e.g. `--d:180px` on mobile) |
| How far the person pops out | `scale(1.45)`; higher = bigger pop |
| Person size at rest | `calc(var(--d) * .92)` on the image |
| Ring colours | the `linear-gradient` in `.pop-ring` |
| Circle background | the `radial-gradient` in `.pop-ring::after` |
| Bounce feel | the `cubic-bezier(.34,1.45,.5,1)` easing |

**Tip:** the image must have a transparent background. Remove it with remove.bg, Canva's background remover, Photoshop, or the free `rembg` Python tool.
