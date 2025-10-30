import SearchInput from "../common/search-input";
import Container from "./container";
import ThemeToggle from "./theme-toggle";
import { SiBlogger } from "react-icons/si";
import Notifications from "./notifications";
import UserAvatar from "./user-avatar";

export default function Gnb() {
  return (
    <nav className="sticky top-0 border-b z-50 bg-white dark:bg-slate-950">
      <Container>
        <div className="flex justify-between items-center gap-8">
          <div className="flex items-center gap-1 cursor-pointer">
            <SiBlogger size={24} />
            <h1 className="font-bold text-xl">FrontDev Blog</h1>
          </div>
          <div>
            <SearchInput className="w-[300px]" />
          </div>
          <ul className="flex items-center gap-5 md:gap-8">
            <li>
              <ThemeToggle />
            </li>
            <li className="flex items-center">
              <Notifications />
            </li>
            <li>
              <UserAvatar />
            </li>
          </ul>
        </div>
      </Container>
    </nav>
  );
}
