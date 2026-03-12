import { useState } from "react";
import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa";

const initialForm = { name: "", email: "", mobile: "", message: "" };
const formspreeEndpoint = "https://formspree.io/f/xbdanbvw";

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Name is required";
    if (!formData.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = "Invalid email";
    if (!formData.mobile.trim()) next.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(formData.mobile)) next.mobile = "Enter valid 10-digit mobile number";
    if (!formData.message.trim()) next.message = "Message is required";
    return next;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      setSuccess(false);
      setSubmitError("");
      return;
    }
    setErrors({});
    setSuccess(false);
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setSuccess(true);
      setFormData(initialForm);
    } catch (error) {
      setSubmitError("Unable to submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-section py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Contact</p>
            <h2 className="mt-2 text-[2.1rem] font-bold text-accent">Let&apos;s Build Your Project</h2>
            <p className="mt-3 text-slate-600">
              Tell us your branch, project topic, and deadline. We will share a
              clear development plan with milestones.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="https://wa.me/918919718534"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl bg-section p-3.5 text-slate-700 transition hover:bg-primary/10"
              >
                <FaWhatsapp className="text-green-500" />
                <span>+91 89197 18534</span>
              </a>
              <div className="flex items-center gap-3 rounded-xl bg-section p-3.5 text-slate-700">
                <FaEnvelope className="text-primary" />
                <span>hello@projectservo.com</span>
              </div>
              <a
                href="https://instagram.com/projectservo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl bg-section p-3.5 text-slate-700 transition hover:bg-primary/10"
              >
                <FaInstagram className="text-pink-500" />
                <span>@projectservo</span>
              </a>
            </div>
          </div>

          <form
            data-reveal
            className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-6"
            onSubmit={onSubmit}
            noValidate
          >
            <h3 className="text-[2rem] font-semibold text-accent">Request a Consultation</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Your full name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="mobile" className="mb-2 block text-sm font-medium text-slate-700">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={(e) => setFormData((p) => ({ ...p, mobile: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="9876543210"
                />
                {errors.mobile && <p className="mt-1 text-sm text-red-500">{errors.mobile}</p>}
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Mention your domain, requirements, and timeline"
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
              </div>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 w-full rounded-xl bg-primary px-6 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              {isSubmitting ? "Submitting..." : "Submit Request"}
            </button>
            {success && (
              <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                Message submitted successfully.
              </p>
            )}
            {submitError && (
              <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {submitError}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
