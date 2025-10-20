import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaPhone } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);

  // EmailJS Configuration - REPLACE WITH YOUR ACTUAL CREDENTIALS
  const EMAILJS_CONFIG = {
    serviceId: "service_2h0zpha", // Replace with your EmailJS Service ID
    templateId: "template_fwp90lr", // Replace with your EmailJS Template ID
    publicKey: "_y6r8IKhtRxSTvn5_" // Replace with your EmailJS Public Key
  };
  
  const sendEmail = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Basic form validation
    const formData = new FormData(form.current);
    const name = formData.get('user_name');
    const email = formData.get('user_email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    if (!name || !email || !subject || !message) {
      toast.error("Please fill in all fields", {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address", {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    // Send email using EmailJS
    emailjs
      .sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form.current,
        EMAILJS_CONFIG.publicKey
      )
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          setIsLoading(false);
          form.current.reset();
          toast.success("Message sent successfully! ✅ I'll get back to you soon.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Email sending failed:", error.text);
          setIsLoading(false);
          toast.error("Failed to send message. Please try again or contact me directly.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-[5vw] md:px-[7vw] lg:px-[10vw] bg-[#0d081f] overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-600 rounded-full filter blur-3xl"></div>
      </div>
      
      {/* Toast Container */}
      <ToastContainer />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto mb-6"></div>
          <p className="text-gray-300 mt-4 text-lg max-w-3xl mx-auto">
            I'm currently available for freelance work and open to new opportunities. If you have a project that you want to get started or think you need my help with something, then get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Let's talk about everything!</h3>
              <p className="text-gray-400 mb-8">
                Have something in mind? Let's collaborate and create something amazing together. I'm just a message away.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-3 rounded-lg mr-4">
                  <FaMapMarkerAlt className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Location</h4>
                  <p className="text-gray-400">Chh Sambhaji Nagar, Maharashtra</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-lg mr-4">
                  <FaEnvelope className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Email</h4>
                  <p className="text-gray-400">vivek@example.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-lg mr-4">
                  <FaPhone className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Phone</h4>
                  <p className="text-gray-400">+91 7387658465</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-4">
              <h4 className="text-white font-semibold mb-4">Follow me on</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.linkedin.com/in/vivek-kshirsagar-22476b355/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#131025] p-3 rounded-lg hover:bg-gradient-to-r from-blue-400 to-blue-700 transition-all duration-300 transform hover:scale-105"
                >
                  <FaLinkedin className="text-white text-xl" />
                </a>
                <a 
                  href="https://github.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#131025] p-3 rounded-lg hover:bg-gradient-to-r from-gray-400 to-gray-700 transition-all duration-300 transform hover:scale-105"
                >
                  <FaGithub className="text-white text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-[#131025] p-8 rounded-2xl shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold text-white mb-2">Send me a message</h3>
            <p className="text-gray-400 mb-8">Fill out the form below and I'll get back to you as soon as possible.</p>

            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-400 mb-2">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="user_name"
                    placeholder="John Doe"
                    required
                    disabled={isLoading}
                    className="w-full p-4 rounded-lg bg-[#0d081f] text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-400 mb-2">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="user_email"
                    placeholder="john@example.com"
                    required
                    disabled={isLoading}
                    className="w-full p-4 rounded-lg bg-[#0d081f] text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-gray-400 mb-2">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Project Collaboration"
                  required
                  disabled={isLoading}
                  className="w-full p-4 rounded-lg bg-[#0d081f] text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-gray-400 mb-2">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Hello, I would like to discuss a project idea with you..."
                  rows="5"
                  required
                  disabled={isLoading}
                  className="w-full p-4 rounded-lg bg-[#0d081f] text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none disabled:opacity-50"
                />
              </div>
              
              {/* Send Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 font-semibold rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-70 transform hover:scale-105 duration-300"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="text-sm" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;