import { useEffect, useMemo, useRef, useState } from "react";
import { FaComments, FaPaperPlane, FaTimes } from "react-icons/fa";

const quickPrompts = [
  "Show full stack projects",
  "How to contact you?",
  "Which domain is best for me?",
];

const initialBotMessage =
  "Hi, I am your project assistant. Ask me about domains, project ideas, or how to request a project.";

function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "bot", text: initialBotMessage }]);
  const messagesRef = useRef(null);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  useEffect(() => {
    if (!isOpen || !messagesRef.current) return;
    messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, isOpen]);

  const navigateToSection = (sectionId) => {
    const current = window.location.hash;
    const sameHash = current === `#${sectionId}` || current === `#/${sectionId}`;

    if (sameHash) {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.location.hash = `#${sectionId}`;

    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const getBotReply = (text) => {
    const query = text.toLowerCase();

    if (query.includes("full stack")) {
      return "You can explore full stack projects like Attendance Management System, Online Food Ordering, and Product Online System from the Projects section.";
    }
    if (query.includes("machine learning") || query.includes("ml")) {
      return "Machine Learning domain includes Flood Prediction, Anomaly Detection, and Demand Forecasting projects.";
    }
    if (query.includes("iot")) {
      return "IoT domain includes Smart Waste Management, Water Quality Monitoring, and Equipment Health Monitoring projects.";
    }
    if (query.includes("deep learning") || query.includes("dl")) {
      return "Deep Learning projects include 3D Human Pose Estimation, Fraud Detection in Insurance, and Traffic Accident Forecasting.";
    }
    if (query.includes("data science")) {
      return "Data Science domain has Retail Analytics Dashboard, Customer Churn Prediction, and Hospital Readmission Risk Analysis.";
    }
    if (query.includes("blockchain")) {
      return "Blockchain domain includes Digital Certificate Authentication, Online Voting, and Supply Chain Traceability systems.";
    }
    if (
      query.includes("contact") ||
      query.includes("call") ||
      query.includes("phone") ||
      query.includes("whatsapp")
    ) {
      navigateToSection("contact");
      return "Opening Contact section. You can reach us at +91 89197 18534 or submit the consultation form.";
    }
    if (query.includes("review") || query.includes("testimonial")) {
      navigateToSection("reviews");
      return "Opening Reviews section so you can check student feedback.";
    }
    if (query.includes("services")) {
      navigateToSection("services");
      return "Opening Services section to review what support is included.";
    }
    if (query.includes("projects") || query.includes("domain")) {
      navigateToSection("projects");
      return "Opening Projects section. Choose a domain card and click Explore Real-World Projects.";
    }
    if (query.includes("price") || query.includes("cost") || query.includes("fees")) {
      return "Pricing depends on domain, complexity, and timeline. Share your requirements in Contact and you will get a custom estimate.";
    }

    return "I can help with domains, project suggestions, services, reviews, and contact details. Ask a specific question and I will guide you.";
  };

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;

    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setInput("");

    const reply = getBotReply(clean);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    }, 200);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {isOpen && (
        <div className="mb-3 w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <p className="font-semibold">Project Support Chat</p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 transition hover:bg-white/20"
              aria-label="Close chat"
            >
              <FaTimes size={14} />
            </button>
          </div>

          <div ref={messagesRef} className="max-h-72 space-y-3 overflow-y-auto px-3 py-3">
            {messages.map((message, idx) => (
              <div
                key={`${message.role}-${idx}`}
                className={`max-w-[90%] rounded-xl px-3 py-2 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto bg-primary text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 px-3 py-2">
            <div className="mb-2 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={!canSend}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white transition enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <FaPaperPlane size={12} />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-blue-700"
      >
        <FaComments />
        Support Chat
      </button>
    </div>
  );
}

export default AIChatWidget;
