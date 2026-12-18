import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DataTableFilterClearProps {
  onClear: () => void;
  title?: string;
}

export function DataTableFilterClear({ onClear, title }: DataTableFilterClearProps) {
  return (
    <Button
      aria-label={`Clear ${title} filter`}
      className="absolute inset-y-0 left-2 z-10 my-auto opacity-70 hover:opacity-100 focus-visible:opacity-100"
      onClick={onClear}
      size="icon-xs"
      type="button"
      variant="ghost"
    >
      <XCircle className="size-4" />
    </Button>
  );
}

export function DataTableFilterClearSlot() {
  return <span aria-hidden className="size-4 shrink-0" />;
}
