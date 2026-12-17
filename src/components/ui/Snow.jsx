import { isWinter } from "../../utils/season";

// Slow, out-of-focus snow behind whatever sits on top of it. The numbers are
// fixed rather than random: every visit looks the same, and nothing re-rolls on
// a re-render. [left %, size px, blur px, opacity, fall s, head start s]
const FLAKES = [
  [4, 5, 0.5, 0.85, 11, 2],
  [12, 3, 0, 0.7, 15, 9],
  [19, 9, 2, 0.45, 9, 5],
  [27, 4, 0.5, 0.8, 13, 12],
  [34, 3, 0, 0.6, 17, 3],
  [41, 6, 1, 0.65, 10, 7],
  [48, 3, 0, 0.75, 16, 14],
  [55, 11, 3, 0.4, 8, 1],
  [61, 4, 0.5, 0.8, 14, 6],
  [68, 5, 0.5, 0.7, 12, 10],
  [74, 3, 0, 0.65, 18, 4],
  [80, 8, 2, 0.5, 9, 8],
  [87, 4, 0, 0.8, 13, 1],
  [93, 6, 1, 0.6, 11, 11],
  [97, 3, 0, 0.7, 16, 7],
];

export default function Snow() {
  if (!isWinter()) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      {FLAKES.map(([left, size, blur, opacity, fall, start]) => (
        // The column is as tall as its box, so a percentage carries the flake
        // all the way down whatever the height.
        <i
          key={left}
          className="absolute top-0 h-full animate-snow"
          style={{ left: `${left}%`, animationDuration: `${fall}s`, animationDelay: `-${start}s` }}
        >
          <i
            className="block rounded-full bg-white"
            style={{ width: size, height: size, opacity, filter: blur ? `blur(${blur}px)` : undefined }}
          />
        </i>
      ))}
    </span>
  );
}
