
import { useState } from "react";
import {
  Mail,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
  Linkedin,
  Github,
  X,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/Button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "abhi9.mails@gmail.com",
    href: "mailto:abhi9.mails@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "get phone number",
    isPhone: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/abhinav-singh-4486353b7",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Check out my projects",
    href: "https://github.com/abhi9singh1",
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [showPhonePopup, setShowPhonePopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error("Email sending failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let's <span className="text-primary">Connect</span>
          </h2>

          <p className="text-muted-foreground mt-5 max-w-2xl mx-auto">
            Interested in connecting or discussing an opportunity?
            Feel free to send me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Contact Information
            </h3>

            <p className="text-muted-foreground mb-8">
              I'm open to software engineering opportunities,
              collaborations, and meaningful conversations.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                if (item.isPhone) {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setShowPhonePopup(true)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors text-left"
                    >
                      <div className="p-3 rounded-lg bg-primary/10 text-primary">
                        <Icon size={22} />
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="font-medium">
                          {item.value}
                        </p>
                      </div>
                    </button>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Icon size={22} />
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="font-medium">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-8 p-6 rounded-xl border border-primary/20 bg-primary/5">
              <h4 className="font-semibold mb-2">
                Open to Opportunities
              </h4>
              <p className="text-sm text-muted-foreground">
                I'm interested in software engineering roles where
                I can apply my problem-solving skills, strengthen
                my technical knowledge, and contribute to meaningful
                projects.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-6 md:p-8 rounded-2xl border border-border bg-card">
            <h3 className="text-2xl font-bold mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={status === "sending"}
                className="w-full"
              >
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send size={16} className="ml-2" />
                  </>
                )}
              </Button>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-500 text-sm">
                  <CheckCircle size={18} />
                  Message sent successfully!
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-500 text-sm">
                  <AlertCircle size={18} />
                  Failed to send message. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Phone Popup */}
      {showPhonePopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setShowPhonePopup(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPhonePopup(false)}
              aria-label="Close popup"
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X size={20} />
            </button>

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail size={24} />
            </div>

            <h3 className="text-xl font-bold text-center mb-2">
              Contact via Email
            </h3>

            <p className="text-sm text-muted-foreground text-center mb-6">
              To get in touch, please send me a message via email.
            </p>

            <a
              href="mailto:abhi9.mails@gmail.com"
              className="block w-full rounded-lg bg-primary px-5 py-3 text-center font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Send Email
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
