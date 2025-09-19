import Logo from "@/assets/img/logo.jpg";
import MaxWidthWrapper from "../max-width-wrapper";

const Footer = () => {
  return (
    <footer className="flex h-16 w-full items-center justify-center border-t">
      <MaxWidthWrapper className="flex w-full items-center justify-between p-3.5">
        <div className="flex items-center justify-center gap-2.5">
          <img src={Logo} alt="logo" className="size-8.5 rounded-md" />
          <span className="hidden font-semibold text-2xl md:block">Culture Fit</span>
        </div>
        <p className="text-right text-muted-foreground text-xs">&copy; 2025 Culture-Fit. All rights reserved.</p>
      </MaxWidthWrapper>
    </footer>
  );
};

export default Footer;
