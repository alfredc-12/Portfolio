import { monogram, monogramViewBox } from "@/data/monogram";

export function Brand() {
  return (
    <svg className="brand-symbol" viewBox={monogramViewBox} fill="currentColor" role="img" aria-label="DAG monogram">
      {Object.entries(monogram).map(([part, contour]) => <path key={part} d={contour} />)}
    </svg>
  );
}
