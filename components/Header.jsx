import Link from "next/link";
import { Button } from "./ui/button";

// components
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="py-6 xl:py-10 text-white bg-primary">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href="/">
          <h1 className="text-3xl font-semibold">
            Subhasingha<span style={{ color: "#00ff99" }}>.</span>
          </h1>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden xl:flex items-center gap-8">
        <Nav />
        <Link href="/contact">
        <Button>
          Hire Me
          </Button>
          </Link>

      </div>

      {/* Mobile navigation */}
      <div className="xl:hidden"> 
        <MobileNav />
        </div>
      </div>
      
    </header>
  );
};

export default Header;
