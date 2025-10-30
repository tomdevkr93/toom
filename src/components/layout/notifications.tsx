import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell } from "lucide-react";

export default function Notifications() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative cursor-pointer">
        <div className="absolute bg-rose-500 w-5 h-5 rounded-full text-sm flex items-center justify-center bottom-3 left-2 text-white">
          <span>5</span>
        </div>
        <Bell size={24} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full max-w-[400px]">
        <div className="flex gap-4 justify-between mb-2 p-2">
          <h3 className="font-bold text-lg">Notifications</h3>
          <button>Mark all as read</button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
