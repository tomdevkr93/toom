import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export default function SearchInput({ className }: Props) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon
        size={20}
        className="absolute left-2 top-1/2 -translate-y-1/2"
      />
      <Input
        type="search"
        placeholder="Search"
        className="pl-10 bg-primary/5 dark:bg-primary"
      />
    </div>
  );
}
