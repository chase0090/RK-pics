import { Link } from "react-router-dom";
import { Instagram, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <Link to="/" className="font-heading text-xl tracking-wider text-foreground">
        RK <span className="text-primary">Photography</span>
      </Link>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} RK Photography. All rights reserved.
      </p>
      <div className="flex gap-4">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
          <Instagram size={20} />
        </a>
        <a href="mailto:hello@rkphotography.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
          <Mail size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
