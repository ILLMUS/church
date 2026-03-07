import { Instagram, Youtube, Music } from "lucide-react";
import FadeIn from "./FadeIn";

const socials = [
  { icon: Instagram, label: "Instagram", href: "#", handle: "@musicmovesatoms" },
  { icon: Youtube, label: "YouTube", href: "#", handle: "Music Moves Atoms" },
  { icon: Music, label: "Spotify", href: "#", handle: "MMA on Spotify" },
];

const SocialStrip = () => (
  <section className="py-20 bg-muted">
    <div className="max-w-4xl mx-auto px-6">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-heading text-center text-foreground mb-12">
          Stay <span className="text-primary">Connected</span>
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {socials.map(({ icon: Icon, label, href, handle }, i) => (
          <FadeIn key={label} delay={i * 0.1}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-sm hover:border-primary transition-all group"
            >
              <Icon className="text-primary group-hover:scale-110 transition-transform" size={28} />
              <div>
                <p className="font-heading text-sm text-foreground">{label}</p>
                <p className="text-muted-foreground text-xs font-body">{handle}</p>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default SocialStrip;
