"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { serviceOptions, whatsappNumber } from "@/data/services";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: serviceOptions[0],
    details: "",
  });
  const [error, setError] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };


const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Pembuatan pesan yang lebih terstruktur dan profesional
    const message = [
      `Hello *BATNKITTY Team*!`,
      ``, // Baris kosong untuk spasi
      `My name is *${formData.name}* and I am interested in starting a project with your agency.`,
      ``,
      `*Inquiry Details:*`,
      `• *Service Required:* ${formData.service}`,
      `• *Contact Email:* ${formData.email}`,
      ``,
      `*Project Brief:*`,
      `${formData.details || "_I would like to discuss the details further with your team._"}`,
      ``,
      `Looking forward to hearing from you. Thank you!`
    ].join("\n");

    const encodedMessage = encodeURIComponent(message);
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm text-neutral-300">
          <span className="mb-2 block">Name</span>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-violet-400"
            placeholder="Alex Morgan"
          />
        </label>

        <label className="block text-sm text-neutral-300">
          <span className="mb-2 block">Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-violet-400"
            placeholder="alex@company.com"
          />
        </label>
      </div>

      <label className="mt-6 block text-sm text-neutral-300">
        <span className="mb-2 block">Service Needed</span>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-violet-400"
        >
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-6 block text-sm text-neutral-300">
        <span className="mb-2 block">Project Details</span>
        <textarea
          name="details"
          value={formData.details}
          onChange={handleChange}
          required
          rows={6}
          className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-violet-400"
          placeholder="Tell us about your idea, timeline, goals, and preferred launch style..."
        />
      </label>

      {error ? <p className="mt-4 text-sm text-rose-400">{error}</p> : null}

      <button
        type="submit"
        className="mt-8 inline-flex items-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
      >
        Start WhatsApp Conversation
      </button>
    </motion.form>
  );
}
