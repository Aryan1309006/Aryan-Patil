import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { SiFairphone, SiGmail, SiLinphone } from "react-icons/si";
import { FiMail, FiMapPin } from "react-icons/fi";
import { LuPhone } from "react-icons/lu";

export default function Contact() {
  const form = useRef();
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(serviceId, templateId, form.current, publicKey).then(
      () => {
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("Failed to send message.");
        console.log(error);
      },
    );
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-5">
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
        <div className="w-full lg:w-1/2 rounded-2xl border border-slate-800 bg-gray-900 p-6 sm:p-8">
          <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>

          <p className="text-zinc-400 leading-7 mb-8">
            I'm currently looking for internship opportunities, freelance
            projects, and collaborations. Feel free to contact me using the
            form.
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-cyan-400 font-medium">
                <SiGmail className="inline" /> Email
              </p>
              <p className="text-zinc-300 break-all">aryan@example.com</p>
            </div>
            <div>
              <p className="text-cyan-400 font-medium">
                <LuPhone className="inline" /> Phone
              </p>
              <p className="text-zinc-300">+91 98765 43210</p>
            </div>

            <div>
              <p className="text-cyan-400 font-medium">
                {" "}
                <FiMapPin className="inline" />
                Location
              </p>
              <p className="text-zinc-300">Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="w-full lg:w-1/2 rounded-2xl border border-slate-800 bg-gray-900 p-6 sm:p-8 space-y-5"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 outline-none focus:border-cyan-400"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full rounded-lg border border-slate-700 bg-gray-950 p-3 outline-none focus:border-cyan-400"
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
            className="w-full resize-none rounded-lg border border-slate-700 bg-gray-950 p-3 outline-none focus:border-cyan-400"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-400 hover:bg-blue-300 py-3 font-semibold text-black transition cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
