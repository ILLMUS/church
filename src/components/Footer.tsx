import { Instagram, Youtube, Music } from "lucide-react";

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Music, label: "Spotify", href: "#" },
];

const Footer = () => (
  <footer className="bg-muted border-t border-border py-10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-muted-foreground text-sm font-body">
        © {new Date().getFullYear()} Atomic Beats Studios. All rights reserved.
      </p>
      <div className="flex items-center gap-5">
        {socialLinks.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
