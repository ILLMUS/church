import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import SocialStrip from "@/components/SocialStrip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.png";
import aboutImg from "@/assets/about-artist.png";
import logo from "@/assets/logo.png";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 text-center px-6">
          <motion.img
            src={logo}
            alt="Atomic Beats Studios Logo"
            className="w-28 h-28 md:w-40 md:h-40 mx-auto mb-8 object-contain"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-primary glow-red mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Atomic Beats Studios
          </motion.h1>
          <motion.p
            className="text-muted-foreground text-lg md:text-xl font-body mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Raw energy. Unfiltered sound. Premium performance.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link
              to="/music"
              className="px-8 py-4 bg-primary text-primary-foreground font-heading text-sm tracking-widest hover:bg-primary/80 transition-colors"
            >
              Listen Now
            </Link>
            <Link
              to="/bookings"
              className="px-8 py-4 border border-primary text-primary font-heading text-sm tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Book The Artist
            </Link>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-5 h-8 border-2 border-muted-foreground rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-muted-foreground rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <img
              src={aboutImg}
              alt="Artist portrait"
              className="w-full max-w-md mx-auto rounded-sm border border-border"
              loading="lazy"
            />
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <h2 className="text-3xl md:text-5xl font-heading text-foreground mb-6">
              About <span className="text-primary">The Artist</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Born from the underground, Atomic Beats Studios represents the raw pulse of modern hip hop. 
              Every bar is precision-engineered, every beat hits different. From sold-out shows to 
              millions of streams, the energy never stops.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              With a sound that bridges aggressive trap with introspective lyricism, AB Studios has carved 
              out a lane that's impossible to ignore. The movement is real. The music proves it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Spotify Embed */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Featured <span className="text-primary">Track</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="border border-border rounded-sm overflow-hidden">
              <iframe
                src="https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT?utm_source=generator&theme=0"
                width="100%"
                height="352"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0"
                title="Spotify Player"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SoundCloud Embed */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              On <span className="text-primary">SoundCloud</span>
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

      {/* YouTube Promo */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Promo <span className="text-primary">Reel</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="aspect-video border border-border rounded-sm overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="YouTube Promo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="border-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Social Strip */}
      <SocialStrip />

      <Footer />
    </main>
  );
};

export default Index;
