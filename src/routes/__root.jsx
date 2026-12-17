import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { ArrowUpRight, Compass } from "lucide-react";
import Footer from "../components/Footer";

function RootLayout() {
  return (
    <div className="min-h-screen">
      <header className="absolute inset-x-0 top-0 z-50 grid w-full grid-cols-[1fr_auto_1fr] items-center px-[clamp(24px,6.5vw,104px)] py-[25px] text-white max-[920px]:grid-cols-[1fr_auto] max-[600px]:px-[18px] max-[600px]:py-[19px]">
        <Link
          className="inline-flex items-center justify-self-start gap-[9px] text-[1.35rem] font-bold tracking-[-0.06em] text-white no-underline max-[600px]:gap-[6px] max-[600px]:text-[1.15rem]"
          to="/"
          aria-label="Holiday home"
        >
          <Compass
            className="text-[#f3bd77] max-[600px]:w-[21px]"
            aria-hidden="true"
            size={25}
            strokeWidth={1.8}
          />
          <span>Holiday</span>
        </Link>

        <nav
          className="flex items-center gap-[clamp(18px,3vw,42px)] max-[920px]:justify-self-end max-[600px]:gap-3"
          aria-label="Main navigation"
        >
          <Link
            className="text-[0.9rem] font-medium text-white/90 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#f3bd77] max-[600px]:text-[0.78rem]"
            to="/"
          >
            Home
          </Link>

          <Link
            className="text-[0.9rem] font-medium text-white/90 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#f3bd77] max-[600px]:text-[0.78rem]"
            to="/Explorer"
          >
            Destinations
          </Link>

          <Link
            className="text-[0.9rem] font-medium text-white/90 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#f3bd77] max-[600px]:text-[0.78rem]"
            to="/users"
          >
            Travelers
          </Link>
          <Link
            className="text-[0.9rem] font-medium text-white/90 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#f3bd77] max-[600px]:text-[0.78rem]"
            to="/about"
          >
            About
          </Link>
        </nav>

        <Link
          className="inline-flex items-center justify-self-end gap-2 rounded-full border border-white/50 px-4 py-[11px] text-[0.85rem] font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-[#26342e] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#f3bd77] max-[920px]:hidden"
          to="/about"
        >
          Plan your trip
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </header>
      <Outlet />
      <Footer />
    </div>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
});
