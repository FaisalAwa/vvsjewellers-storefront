import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function OpenCart({
  className,
  quantity,
}: {
  className?: string;
  quantity?: number;
}) {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center rounded-md bg-brand-secondary text-white transition-opacity hover:opacity-90">
      <ShoppingCartIcon
        className={clsx("h-5 w-5", className)}
      />
      {quantity ? (
        <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-brand-primary text-[11px] font-bold text-white flex items-center justify-center">
          {quantity}
        </div>
      ) : null}
    </div>
  );
}
