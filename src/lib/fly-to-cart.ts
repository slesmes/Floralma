/**
 * Animación "vuelo al carrito": un grano viaja desde el botón hasta el icono
 * del carrito visible. Usa Web Animations API (transform/opacity) y respeta
 * prefers-reduced-motion.
 */
export function flyToCart(from: HTMLElement | null) {
  if (!from || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]")).find(
    (el) => el.offsetParent !== null,
  );
  if (!target) return;

  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const startX = a.left + a.width / 2;
  const startY = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - startX;
  const dy = b.top + b.height / 2 - startY;

  const bean = document.createElement("span");
  bean.setAttribute("aria-hidden", "true");
  Object.assign(bean.style, {
    position: "fixed",
    left: `${startX - 9}px`,
    top: `${startY - 12}px`,
    width: "18px",
    height: "24px",
    borderRadius: "50%",
    background: "#c4401a",
    boxShadow: "inset -3px 0 0 rgba(0,0,0,.18)",
    zIndex: "100",
    pointerEvents: "none",
  } satisfies Partial<CSSStyleDeclaration>);
  document.body.appendChild(bean);

  const midX = dx * 0.5;
  const midY = Math.min(dy, 0) - 120;

  const anim = bean.animate(
    [
      { transform: "translate(0,0) scale(0.4) rotate(0deg)", opacity: 0 },
      { transform: `translate(${midX * 0.3}px, ${midY * 0.5}px) scale(1.1) rotate(90deg)`, opacity: 1, offset: 0.2 },
      { transform: `translate(${midX}px, ${midY}px) scale(1) rotate(200deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.35) rotate(320deg)`, opacity: 0.6 },
    ],
    { duration: 850, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" },
  );
  anim.onfinish = () => bean.remove();
}
