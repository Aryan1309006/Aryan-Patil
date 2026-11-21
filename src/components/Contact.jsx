import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { SiGmail } from "react-icons/si";
import { FiMail, FiMapPin } from "react-icons/fi";
import { LuPhone } from "react-icons/lu";

export default function Contact() {
  const form = useRef();
  const isSendingRef = useRef(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSendingRef.current) return;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: "Email service is not configured properly.",
      });
      return;
    }

    isSendingRef.current = true;
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      setStatus({
        type: "success",
        message: "Message sent successfully! I will get back to you soon.",
      });
      form.current.reset();
    } catch (error) {
      console.error("Email send error:", error);
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again or email directly.",
      });
    } finally {
      isSendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Heading */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <FiMail className="text-3xl text-cyan-400" />
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Contact</h2>
      </div>

      <hr className="my-6 border-slate-800" />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left */}
        <div className="w-full lg:w-1/2 rounded-2xl border border-slate-800 bg-gray-900 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>

            <p className="text-zinc-400 leading-relaxed mb-8">
              I'm currently looking for internship opportunities, freelance
              projects, and collaborations. Feel free to contact me using the
              form.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-cyan-400 font-medium flex items-center gap-2">
                <SiGmail /> Email
              </p>
              <a
                href="mailto:aryanpatil13092006@gmail.com"
                className="text-zinc-300 hover:text-white transition break-all"
              >
                aryanpatil13092006@gmail.com
              </a>
            </div>

            <div>
              <p className="text-cyan-400 font-medium flex items-center gap-2">
                <LuPhone /> Phone
              </p>
              <p className="text-zinc-300">+91 86557 17097</p>
            </div>

            <div>
              <p className="text-cyan-400 font-medium flex items-center gap-2">
                <FiMapPin /> Location
              </p>
              <p className="text-zinc-300">Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="w-full lg:w-1/2 rounded-2xl border border-slate-800 bg-gray-900 p-6 sm:p-8 space-y-4"
        >
          <div>
            <label htmlFor="user_name" className="sr-only">
              Your Name
            </label>
            <input
              id="user_name"
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 text-white outline-none focus:border-cyan-400 transition"
            />
          </div>

          <div>
            <label htmlFor="user_email" className="sr-only">
              Your Email
            </label>
            <input
              id="user_email"
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 text-white outline-none focus:border-cyan-400 transition"
            />
          </div>

          <div>
            <label htmlFor="subject" className="sr-only">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 text-white outline-none focus:border-cyan-400 transition"
            />
          </div>

          <div>
            <label htmlFor="message" className="sr-only">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full resize-none rounded-lg border border-slate-700 bg-gray-950 p-3 text-white outline-none focus:border-cyan-400 transition"
            />
          </div>

          {status.message && (
            <div
              className={`p-3 rounded-lg text-sm ${
                status.type === "success"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 py-3 font-semibold text-black transition cursor-pointer"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
