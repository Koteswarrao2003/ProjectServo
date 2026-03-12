import { FaEnvelope, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { icon: FaWhatsapp, href: "https://wa.me/918919718534", label: "WhatsApp" },
  { icon: FaInstagram, href: "https://instagram.com/projectservo", label: "Instagram" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaEnvelope, href: "mailto:hello@projectservo.com", label: "Mail" },
];

function Footer() {
  return (
    <footer className="bg-black py-14 text-slate-200">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-extrabold text-white">ProjectServo</h3>
            <p className="mt-3 max-w-sm text-slate-300">
              Portfolio-focused academic project development for students from all courses.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-slate-300 transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Social</h4>
            <div className="mt-4 flex gap-3">
              {social.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-lg bg-white/10 p-3 text-slate-200 transition hover:bg-primary hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-slate-400">
          Copyright (c) {new Date().getFullYear()} ProjectServo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
