import FadeIn from "@/components/FadeIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialStrip from "@/components/SocialStrip";
import album1 from "@/assets/album-1.png";
import album2 from "@/assets/album-2.png";
import album3 from "@/assets/album-3.png";
import press1 from "@/assets/press-1.png";
import aboutArtist from "@/assets/about-artist.png";
import heroBg from "@/assets/hero-bg.png";

const albums = [
  { title: "Atomic Era", year: "2025", image: album1 },
  { title: "Night Code", year: "2024", image: album2 },
  { title: "Flame Protocol", year: "2023", image: album3 },
];

const pressImages = [press1, aboutArtist, heroBg, album1, album2, album3];

const MusicMedia = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-heading text-foreground mb-4">
              Music & <span className="text-primary">Media</span>
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-xl">
              Explore the discography, watch the visuals, feel the energy.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Discography Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground mb-10">
              Discography
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((album, i) => (
              <FadeIn key={album.title} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-sm border border-border bg-card">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={album.image}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg text-foreground">{album.title}</h3>
                    <p className="text-muted-foreground text-sm font-body">{album.year}</p>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300 pointer-events-none rounded-sm" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Spotify */}
      <section className="py-16 px-6 bg-muted">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Stream on <span className="text-primary">Spotify</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="border border-border rounded-sm overflow-hidden">
              <iframe
                src="https://open.spotify.com/embed/artist/4q3ewBCX7sLwd24euuV69X?utm_source=generator&theme=0"
                width="100%"
                height="352"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0"
                title="Spotify Artist"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SoundCloud */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Listen on <span className="text-primary">SoundCloud</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="border border-border rounded-sm overflow-hidden">
              <iframe
                width="100%"
                height="300"
                scrolling="no"
                allow="autoplay"
                src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/1234567890&color=%23ff0000&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true"
                title="SoundCloud Player"
                className="border-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* YouTube */}
      <section className="py-16 px-6 bg-muted">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Watch on <span className="text-primary">YouTube</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="aspect-video border border-border rounded-sm overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="YouTube Playlist"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="border-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Press Gallery */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground mb-10">
              Press <span className="text-primary">Gallery</span>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {pressImages.map((img, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="group relative aspect-square overflow-hidden rounded-sm border border-border">
                  <img
                    src={img}
                    alt={`Press photo ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <SocialStrip />
      <Footer />
    </main>
  );
};

export default MusicMedia;
