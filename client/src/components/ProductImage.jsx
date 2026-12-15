import { useState } from "react";
import {
  Smartphone,
  Laptop,
  Camera,
  Shirt,
  Footprints,
  Watch,
  BookOpen,
  Package,
} from "lucide-react";
export default function ProductImage({ src, alt, iconSize = 50 }) {
  const [failed, setFailed] = useState("");
  const Icon =
    [
      [/phone|pixelon/i, Smartphone],
      [/laptop/i, Laptop],
      [/cam/i, Camera],
      [/shirt|jacket/i, Shirt],
      [/watch/i, Watch],
      [/shoe|sneaker/i, Footprints],
      [/code|design/i, BookOpen],
    ].find(([re]) => re.test(alt))?.[1] || Package;
  return src && src !== failed ? (
    <img
      loading="lazy"
      className="w-full h-full object-contain"
      src={src}
      alt={alt}
      onError={() => setFailed(src)}
    />
  ) : (
    <div className="grid place-items-center h-full w-full bg-linear-to-br from-indigo-50 to-sky-100 text-primary">
      <Icon size={iconSize} strokeWidth={1.3} />
    </div>
  );
}
