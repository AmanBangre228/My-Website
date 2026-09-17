---
name: GSAP Animation Skill
description: Expert guidelines for using GSAP for high-performance web animations.
---
# GSAP Animation Skill

- **Timelines**: Use `gsap.timeline()` for sequencing.
- **ScrollTrigger**: Pin elements, scrub animations, and trigger on scroll.
- **Performance**: Always animate transforms (`x`, `y`, `rotation`, `scale`) and `opacity`. Avoid animating layout properties like `width`, `height`, `top`, `left`.
- **Cleanup**: Always revert or kill GSAP animations in React `useEffect` cleanups (e.g., using `gsap.context()`).
