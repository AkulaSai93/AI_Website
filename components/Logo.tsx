import { brand } from "@/lib/site";

export default function Logo() {
  return (
    <a href="#" className="group flex items-center gap-2.5" aria-label={`${brand.name} home`}>
      <span className="relative grid h-7 w-7 place-items-center">
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none">
          <circle cx="14" cy="14" r="12.5" stroke="white" strokeOpacity=".25" />
          <ellipse
            cx="14"
            cy="14"
            rx="12.5"
            ry="4.6"
            transform="rotate(-28 14 14)"
            stroke="#4d5dff"
            className="origin-center transition-transform duration-700 group-hover:rotate-180"
          />
          <circle cx="14" cy="14" r="3.2" fill="white" />
        </svg>
      </span>
      <span className="font-display text-[22px] font-medium tracking-[-0.04em] text-white">
        {brand.name}
      </span>
    </a>
  );
}
