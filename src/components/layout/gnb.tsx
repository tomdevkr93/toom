import Container from "./container";
import ThemeToggle from "./theme-toggle";

export default function Gnb() {
  return (
    <nav className="sticky top-0 border-b z-50 bg-white dark:bg-slate-950">
      <Container>
        <div className="flex justify-between items-center gap-8">
          <div className="flex items-center gap-1 cursor-pointer">
            <div>Icon</div>
            <h1>FrontDev Blog</h1>
          </div>
          <div>
            <div>Search</div>
          </div>
          <ul className="flex items-center gap-5 md:gap-8">
            <li>
              <ThemeToggle />
            </li>
            <li>Notification</li>
            <li>UserMenu</li>
          </ul>
        </div>
      </Container>
    </nav>
  );
}
