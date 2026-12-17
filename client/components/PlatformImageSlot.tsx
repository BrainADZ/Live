import Image from "next/image";
import { ImageIcon } from "lucide-react";

type PlatformImageSlotProps = {
  src?: string;
  alt: string;
  label: string;
};

export default function PlatformImageSlot({ src, alt, label }: PlatformImageSlotProps) {
  return (
    <div className="relative flex min-h-70 items-center justify-center overflow-hidden rounded-[24px] border-2 border-dashed border-[#b8c9e9] bg-[#f3f6fc] md:min-h-90">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
      ) : (
        <div className="flex flex-col items-center gap-3 px-6 text-center text-[#52678e]">
          <ImageIcon size={42} strokeWidth={1.4} aria-hidden="true" />
          <span className="text-[17px] font-medium">{label}</span>
          <span className="text-[14px]">Add your product screenshot here</span>
        </div>
      )}
    </div>
  );
}
