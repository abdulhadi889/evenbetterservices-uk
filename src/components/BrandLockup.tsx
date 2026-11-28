import { BrandMark } from "@/components/BrandMark";

type Props = {
  size?: number;
  className?: string;
  tone?: "light" | "dark";
};

/** Horizontal logo: globe plus Even Better (teal) and Services (navy). */
export function BrandLockup({ size = 42, className = "", tone = "light" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark size={size} />
      <span className="text-left leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-[#1aa8a0] sm:text-base">
          Even Better
        </span>
        <span
          className={`block text-[15px] font-bold tracking-tight sm:text-base ${
            tone === "dark" ? "text-white" : "text-[#d7deea]"
          }`}
        >
          Services
        </span>
      </span>
    </span>
  );
}
