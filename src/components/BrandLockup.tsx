import { BrandMark } from "@/components/BrandMark";

type Props = {
  size?: number;
  className?: string;
  tone?: "default" | "onDark";
};

/** Horizontal logo: globe plus Even Better (teal) and Services (navy). */
export function BrandLockup({ size = 42, className = "", tone = "default" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark size={size} />
      <span className="text-left leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-[#20B2AA] sm:text-base">
          Even Better
        </span>
        <span
          className={`block text-[15px] font-bold tracking-tight sm:text-base ${
            tone === "onDark" ? "text-white" : "text-[#0A2540]"
          }`}
        >
          Services
        </span>
      </span>
    </span>
  );
}
