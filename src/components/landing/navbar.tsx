import { Menu } from "lucide-react";
import Logo from "@/assets/img/logo.jpg";
import MaxWidthWrapper from "../max-width-wrapper";
import { ModeToggle } from "../mode-toggle";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

const Navbar = () => {
  return (
    <nav className="fixed top-5 z-[2] flex h-16 w-full items-center justify-center">
      <MaxWidthWrapper className="flex items-center justify-between p-3.5">
        <div className="w-[106px]">
          <img src={Logo} alt="logo" className="size-8.5 rounded-md" />
        </div>
        <div className="hidden items-center justify-center gap-5 md:flex px-10 py-3 rounded-2xl bg-white/60  backdrop-blur">
          {["Home", "About" ,"Features", "Services", "Benefits"].map((item, idx) => (
            <a href={`#${item.toLowerCase()}`} key={idx} className="font-semibold">
              {item}
            </a>
          ))}
        </div>
        <div className="hidden items-center justify-center gap-2.5 md:flex">
          <Button size="sm" variant="default">
            Contect Us
          </Button>
          <ModeToggle />
        </div>
        <div className="flex items-center gap-2.5 md:hidden">
          <ModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["Features", "Benefits", "Demo"].map((item, idx) => (
                <DropdownMenuItem key={idx}>
                  <a href={`#${item.toLowerCase()}`}>{item}</a>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem variant="default">Login</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </MaxWidthWrapper>
    </nav>
  );
};

export default Navbar;
