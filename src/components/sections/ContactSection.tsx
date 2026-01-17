import { useState } from "react";
import MinecraftButton from "../minecraft/MinecraftButton";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Message sent! Thanks for reaching out, adventurer!");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 relative bg-stone-brick-background bg-contain"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="font-minecraft text-3xl sm:text-4xl text-card-foreground [text-shadow:3px_3px_0px_hsl(0_0%_25%)]">
              Send a Message
            </h2>
            <p className="font-minecraft text-sm text-white text-card-foreground/80 mt-2">
              Drop a message in my mailbox!
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Form Container */}
            <div className="bg-plank-background bg-contain border-8 border-border p-6 shadow-block">
              {/* Name Input */}
              <div className="mb-4">
                <label className="block font-minecraft text-white text-sm text-card-foreground mb-2 ">
                  Your Name:
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full font-minecraft text-sm p-3 bg-dirt-dark border-4 border-border text-card-foreground placeholder:text-card-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="Steve..."
                />
              </div>

              {/* Email Input */}
              <div className="mb-4">
                <label className="block font-minecraft text-white text-sm text-card-foreground mb-2">
                  Email Address:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full font-minecraft text-sm p-3 bg-dirt-dark border-4 border-border text-card-foreground placeholder:text-card-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="steve@minecraft.net..."
                />
              </div>

              {/* Message Textarea */}
              <div className="mb-6">
                <label className="block font-minecraft text-white text-sm text-card-foreground mb-2">
                  Your Message:
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full font-minecraft text-sm p-3 bg-dirt-dark border-4 border-border text-card-foreground placeholder:text-card-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                  placeholder="Hello! I found diamonds..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <MinecraftButton variant="primary" size="lg" type="submit">
                  Send Message
                </MinecraftButton>
              </div>
            </div>
          </form>

          {/* Social Links */}
          <div className="mt-12 text-center">
            <p className="font-minecraft text-card-foreground text-xl mb-4">
              Or find me on:
            </p>
            <div className="flex justify-center gap-4">
              {[
                {
                  name: "GitHub",
                  emoji: <Github />,
                  url: "https://github.com/ansori123cs",
                },
                {
                  name: "LinkedIn",
                  emoji: <Linkedin />,
                  url: "https://www.linkedin.com/in/ahmad-ansori-07368b228/",
                },
                {
                  name: "Instagram",
                  emoji: <Instagram />,
                  url: "https://www.instagram.com/ahmadansori49/",
                },
                {
                  name: "Email",
                  emoji: <Mail />,
                  url: "ahmadansori985@gmail.com",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  className="mc-slot w-12 h-12 sm:w-14 sm:h-14 flex items-center text-white justify-center hover:ring-2 hover:ring-gold transition-all"
                  title={social.name}
                >
                  <span className="text-xl sm:text-2xl">{social.emoji}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
