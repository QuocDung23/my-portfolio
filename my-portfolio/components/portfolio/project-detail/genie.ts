// The upper edge opens first, while the curved sides converge on the card.
export function genie(panel: HTMLDialogElement, card: HTMLElement) {
  const source = card.getBoundingClientRect();
  const box = panel.getBoundingClientRect();
  const x =
    (Math.max(0, source.left) + Math.min(innerWidth, source.right)) / 2 -
    box.left -
    box.width / 2;
  const y = Math.min(innerHeight - 12, source.bottom - 24) - box.bottom;
  const rows = Array.from({ length: 17 }, (_, i) => i / 16);
  function frame(offset: number, width: number, height: number, pinch: number) {
    const edge = (t: number, side: number) => {
      const curve = t * t * (3 - 2 * t);
      const neck = Math.max(-42, Math.min(42, (x / box.width) * 100));
      const left = 50 + side * 50 + (neck - side * 45) * curve * pinch;
      return `${left}% ${t * 100}%`;
    };
    const points = [
      ...rows.map((t) => edge(t, -1)),
      ...rows.map((t) => edge(1 - t, 1)),
    ];
    return {
      offset,
      opacity: offset ? 1 : 0,
      clipPath: `polygon(${points.join(",")})`,
      transform: `translate(${x * Math.max(0, 1 - width)}px, ${y * (1 - height)}px) scale(${width}, ${height})`,
    };
  }
  return [
    frame(0, 0.09, 0.025, 0.97),
    frame(0.22, 0.46, 0.28, 1),
    frame(0.48, 0.92, 0.83, 0.87),
    frame(0.7, 1, 1, 0.23),
    frame(0.83, 1.008, 1.012, 0),
    frame(1, 1, 1, 0),
  ];
}
