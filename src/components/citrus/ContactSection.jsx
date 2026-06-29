import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const { ref, isInView } = useScrollReveal();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email is required";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-deep-green relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-lime/5 blur-3xl" />

      <div className="max-w-2xl mx-auto relative z-10">
        <SectionHeading
          title="Get in Touch"
          subtitle="Have a question, recipe suggestion, or just want to talk citrus? Drop us a line."
          light
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-16 h-16 text-lime mx-auto mb-4" />
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-white/60">Thanks for reaching out. We'll get back to you soon.</p>
              <Button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                variant="outline"
                className="mt-6 border-white/20 text-white rounded-full"
              >
                Send Another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-white/70 mb-1.5 block">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-lime/50 transition-colors ${errors.name ? "border-red-500/50" : "border-white/20"}`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-white/70 mb-1.5 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-lime/50 transition-colors ${errors.email ? "border-red-500/50" : "border-white/20"}`}
                    placeholder="you@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-lime/50 transition-colors"
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-lime/50 transition-colors resize-none ${errors.message ? "border-red-500/50" : "border-white/20"}`}
                  placeholder="Tell us what's on your mind..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-citrus text-deep-green font-heading font-semibold text-base py-6 rounded-xl hover:scale-[1.02] transition-transform gap-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}