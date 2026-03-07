import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, Instagram, Youtube, Music } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bookingSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  company: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  eventDate: z.string().trim().min(1, "Event date is required"),
  location: z.string().trim().min(1, "Location is required").max(200),
  budgetRange: z.string().trim().min(1, "Budget range is required"),
  message: z.string().trim().max(2000).optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

const budgetOptions = [
  "R1,000 - R5,000",
  "R5,000 - R10,000",
  "R10,000 - R25,000",
  "R25,000+",
];

const Bookings = () => {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingForm) => {
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Booking request submitted! We'll be in touch.");
    reset();
    setSubmitting(false);
  };

  const inputClass =
    "w-full bg-card border border-border text-foreground font-body px-4 py-3 rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-foreground";

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-heading text-foreground mb-4">
              Bring The Energy To{" "}
              <span className="text-primary">Your Stage.</span>
            </h1>
            <p className="text-muted-foreground font-body text-lg mb-12">
              Ready to book Atomic Beats Studio for your event? Fill out the form
              below and we'll get back to you within 48 hours.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              {/* Full Name */}
              <div>
                <label className="block text-sm font-heading text-muted-foreground mb-2">
                  Full Name *
                </label>
                <input
                  {...register("fullName")}
                  placeholder="Your full name"
                  className={inputClass}
                />
                {errors.fullName && (
                  <p className="text-primary text-xs mt-1 font-body">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-heading text-muted-foreground mb-2">
                  Company / Event Name
                </label>
                <input
                  {...register("company")}
                  placeholder="Company or event name"
                  className={inputClass}
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-heading text-muted-foreground mb-2">
                    Email *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="text-primary text-xs mt-1 font-body">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-heading text-muted-foreground mb-2">
                    Phone *
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className="text-primary text-xs mt-1 font-body">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Event Date & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-heading text-muted-foreground mb-2">
                    Event Date *
                  </label>
                  <input
                    {...register("eventDate")}
                    type="date"
                    className={inputClass}
                  />
                  {errors.eventDate && (
                    <p className="text-primary text-xs mt-1 font-body">
                      {errors.eventDate.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-heading text-muted-foreground mb-2">
                    Location *
                  </label>
                  <input
                    {...register("location")}
                    placeholder="City, State / Country"
                    className={inputClass}
                  />
                  {errors.location && (
                    <p className="text-primary text-xs mt-1 font-body">
                      {errors.location.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-heading text-muted-foreground mb-2">
                  Budget Range *
                </label>
                <select {...register("budgetRange")} className={inputClass}>
                  <option value="">Select budget range</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.budgetRange && (
                  <p className="text-primary text-xs mt-1 font-body">
                    {errors.budgetRange.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-heading text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell us about your event..."
                  className={inputClass + " resize-none"}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-primary text-primary-foreground font-heading text-sm tracking-widest hover:bg-primary/80 disabled:opacity-50 transition-all"
              >
                {submitting ? "Submitting..." : "Submit Booking Request"}
              </button>
            </form>
          </FadeIn>

          {/* Contact info */}
          <FadeIn delay={0.4}>
            <div className="mt-16 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Mail className="text-primary" size={20} />
                <a
                  href="mailto:bookings@musicmovesatoms.com"
                  className="text-muted-foreground hover:text-primary transition-colors font-body"
                >
                  bookings@atomicbeatsstudios.com
                </a>
              </div>
              <div className="flex items-center justify-center gap-6 mt-6">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                  <Instagram size={22} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                  <Youtube size={22} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Spotify">
                  <Music size={22} />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Bookings;
