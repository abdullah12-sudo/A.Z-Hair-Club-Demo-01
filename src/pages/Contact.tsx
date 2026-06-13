import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Calendar,
  Send,
  CheckCircle,
} from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import { BRAND } from "../data/content";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <>
      <PageHero
        subtitle="Get In Touch"
        title="Start Your Transformation"
        description="Book your private consultation today. Our team is ready to answer your questions and design your personalized hair restoration plan."
        image="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1920&q=80"
        primaryCTA="Book Consultation"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Visit Our Premium Clinic
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Experience luxury hair restoration in a private, comfortable setting. Our
                  Faisalabad clinic is designed to make every visit feel premium and personal.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Address</h4>
                    <p className="text-gray-400 text-sm">{BRAND.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a
                      href={`tel:${BRAND.phone}`}
                      className="text-gray-400 text-sm hover:text-gold transition-colors"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-gray-400 text-sm hover:text-gold transition-colors"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                    <p className="text-gray-400 text-sm">{BRAND.hours}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-green-600 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center justify-center gap-2 glass text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 glass p-6 md:p-10 rounded-3xl"
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                  <p className="text-gray-400">
                    We&apos;ve received your inquiry. Our team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-8">
                    <Calendar className="w-6 h-6 text-gold" />
                    <h3 className="text-xl font-bold text-white">Book Your Consultation</h3>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formState.phone}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-colors"
                          placeholder="03XX XXXXXXX"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Service Interested In</label>
                      <select
                        name="service"
                        required
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="" className="bg-charcoal">Select a service</option>
                        <option value="hair-patch" className="bg-charcoal">Hair Patch / Hair System</option>
                        <option value="hair-wig" className="bg-charcoal">Hair Wig Services</option>
                        <option value="transplant" className="bg-charcoal">Hair Transplant Consultation</option>
                        <option value="maintenance" className="bg-charcoal">Hair Maintenance</option>
                        <option value="scalp" className="bg-charcoal">Scalp Analysis</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Message</label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formState.message}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-colors resize-none"
                        placeholder="Tell us about your hair concerns..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full gradient-gold text-matte font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-gold/25 transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Submit Booking Request
                    </button>
                    <p className="text-gray-500 text-xs text-center">
                      Prefer instant response?{" "}
                      <a href={BRAND.whatsapp} className="text-gold hover:underline">
                        Chat with us on WhatsApp
                      </a>
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Location"
            title="Find Us In Faisalabad"
          />
          <div className="rounded-3xl overflow-hidden border border-white/10 h-[400px]">
            <iframe
              title="A.Z Hair Club Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.1234567890123!2d73.1234567!3d31.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDA3JzI0LjQiTiA3M8KwMDcnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%) invert(92%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
