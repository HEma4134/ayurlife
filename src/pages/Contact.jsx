import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ success: false, error: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ success: false, error: "Please fill in all fields." });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ success: false, error: "Enter a valid email address." });
      return;
    }
    setStatus({ success: true, error: "" });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactDetails = [
    { icon: "📍", title: "Address", info: "123 Ayur Street, Wellness City, India" },
    { icon: "📞", title: "Phone", info: "+91 98765 43210" },
    { icon: "📧", title: "Email", info: "ayurlife@example.com" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://facebook.com", color: "text-blue-600" },
    { name: "Instagram", href: "https://instagram.com", color: "text-pink-500" },
    { name: "Twitter", href: "https://twitter.com", color: "text-blue-400" },
    { name: "LinkedIn", href: "https://linkedin.com", color: "text-blue-700" },
  ];

  return (
    <div className="space-y-12 p-6 max-w-6xl mx-auto">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-4xl font-bold text-green-700 mb-2">Contact Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We’d love to hear from you! Reach out to us via email or fill out the form below.
        </p>
      </header>

      {/* Contact Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg space-y-6 hover:shadow-2xl transition"
        >
          <div className="relative">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder=" "
              className="peer w-full p-4 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
            <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all">
              Name
            </label>
          </div>

          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder=" "
              className="peer w-full p-4 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
            <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all">
              Email
            </label>
          </div>

          <div className="relative">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder=" "
              className="peer w-full p-4 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none resize-none"
            ></textarea>
            <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all">
              Message
            </label>
          </div>

          {status.error && <p className="text-red-500 font-medium">{status.error}</p>}
          {status.success && <p className="text-green-600 font-medium">Message sent successfully!</p>}

          <button className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition transform hover:scale-105">
            Send Message
          </button>
        </form>

        {/* Contact Info & Social Links */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6">
            {contactDetails.map((item) => (
              <div
                key={item.title}
                className="flex items-center bg-green-50 p-4 rounded-xl shadow hover:shadow-lg transition"
              >
                <span className="text-2xl mr-4">{item.icon}</span>
                <div>
                  <p className="font-semibold text-green-700">{item.title}</p>
                  <p className="text-gray-700">{item.info}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-6 mt-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                className={`${social.color} text-lg font-semibold hover:scale-110 transform transition`}
              >
                {social.name}
              </a>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="mt-6">
            <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500">
              Map Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
