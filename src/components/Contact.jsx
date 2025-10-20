import { useState } from "react";

import { FaWhatsapp, FaLinkedin, FaGithub, FaDownload } from "react-icons/fa";
const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, message } = formData;

    const text = `👤 Name: ${name}\n📧 Email: ${email}\n💬 Message:\n${message}`;
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown",
        }),
      });

      if (res.ok) {
        setStatus({
          type: "success",
          message: "✅ Message sent to IZIKI Najib!",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: "❌ Failed to send message.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "❌ Something went wrong.",
      });
    }

    // Hide message after 3 seconds
    setTimeout(() => {
      setStatus({ type: "", message: "" });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-r from-indigo-600 to-blue-500 text-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Get in Touch</h2>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full mb-4 px-4 py-3 rounded-lg bg-white/10 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full mb-4 px-4 py-3 rounded-lg bg-white/10 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full mb-4 px-4 py-3 rounded-lg bg-white/10 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-white transition h-32 resize-none"
          ></textarea>
          <button
            type="submit"
            className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg w-full hover:bg-gray-100 transition"
          >
            Send Message
          </button>

          {/* ✅ Status message shown below the button */}
          {status.message && (
            <div
              className={`mt-4 px-4 py-2 rounded-lg text-sm font-medium text-green-200 bg-green-500/30 backdrop-blur-sm transition-all duration-300`}
            >
              {status.message}
            </div>
          )}
        </form>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/+212779456830"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 md:px-4 md:py-2 text-sm md:text-xs rounded-lg transition transform hover:scale-105"
          >
            <FaWhatsapp size={16} />
            WhatsApp
          </a>

          <a
            href="https://linkedin.com/in/najib-iziki-664a88384"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2 md:px-4 md:py-2 text-sm md:text-xs rounded-lg transition transform hover:scale-105"
          >
            <FaLinkedin size={16} />
            LinkedIn
          </a>

          <a
            href="https://github.com/najibiziki"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white font-semibold px-5 py-2 md:px-4 md:py-2 text-sm md:text-xs rounded-lg transition transform hover:scale-105"
          >
            <FaGithub size={16} />
            GitHub
          </a>

          <a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 bg-white text-indigo-700 font-semibold px-5 py-2 md:px-4 md:py-2 text-sm md:text-xs rounded-lg hover:bg-gray-100 transition transform hover:scale-105"
          >
            <FaDownload size={16} />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
