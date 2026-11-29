import { BrandMark } from "@/components/BrandMark";

type Props = {
  size?: number;
  className?: string;
};

/** Horizontal logo: glowing globe with "Even Better" in teal over "Services". */
export function BrandLockup({ size = 42, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark size={size} />
      <span className="text-left font-extrabold leading-[1.02] tracking-[-0.02em]">
        <span className="text-gradient block text-[1.05rem] sm:text-[1.2rem]">Even Better</span>
        <span className="block text-[1.05rem] text-white sm:text-[1.2rem]">Services</span>
      </span>
    </span>
  );
}
