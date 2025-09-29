import { FaEnvelope, FaPhoneAlt, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" className="p-10 bg-gray-50">
            <h4 className="text-2xl font-bold mb-6 text-center text-DesaturatedTeal">
                you need assistance in your project ?
            </h4>

            <h2 className="text-3xl font-bold mb-6 text-center text-DesaturatedTeal">
                Contact Me
            </h2>

            <p className="text-center text-gray-600 mb-8">

                Let’s collaborate! Feel free to reach out through email, phone, or social media.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
                <a href="mailto:yourname@email.com" className="flex items-center gap-2 text-gray-700 hover:text-DesaturatedTeal">
                    <FaEnvelope className="text-xl" /> ngaruiyawaithira@gmail.com
                </a>
                <a href="tel:+254 704 695 675" className="flex items-center gap-2 text-gray-700 hover:text-DesaturatedTeal">
                    <FaPhoneAlt className="text-xl" /> +254 704 695 675 | +254 735 014 619
                </a>
            </div>

            {/* Social Media */}
            <div className="flex justify-center gap-6 mb-12">
                <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-500 hover:text-blue-400">
                    <FaTwitter />
                </a>
                <a href="https://linkedin.com/in/henry-ngaruiya-611695193" target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-500 hover:text-blue-700">
                    <FaLinkedin />
                </a>
                <a href="https://github.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-500 hover:text-black">
                    <FaGithub />
                </a>
            </div>

            {/* Contact Form */}
            <form
                action="https://formspree.io/f/xvgbenpj"  // replace with your Formspree form ID
                method="POST"
                className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-DesaturatedTeal"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-DesaturatedTeal"
                    />
                </div>
                <textarea
                    name="message"
                    rows="5"
                    placeholder="How can I help you?"
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-DesaturatedTeal"
                ></textarea>
                <button
                    type="submit"
                    className="w-full bg-DesaturatedTeal text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
                >
                    Send Message
                </button>
            </form>
        </section>
    );
}
