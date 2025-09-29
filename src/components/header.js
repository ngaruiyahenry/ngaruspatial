import { useState } from "react";
import { FaBars, FaTimes, FaUser, FaProjectDiagram, FaQuoteRight, FaEnvelope } from "react-icons/fa";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "About", href: "#about", icon: <FaUser className="inline mr-1 mb-1" /> },
        { name: "Projects", href: "#projects", icon: <FaProjectDiagram className="inline mr-1 mb-1" /> },
        { name: "Testimonials", href: "#testimonials", icon: <FaQuoteRight className="inline mr-1 mb-1" /> },
        { name: "Contact", href: "#contact", icon: <FaEnvelope className="inline mr-1 mb-1" /> },
    ];

    return (
        <header className="bg-brandGray text-DesaturatedTeal p-4 flex justify-between items-center shadow-md">
            {/* Logo + Heading */}
            <div className="flex items-center space-x-3">
                <img
                    src="/Chatlogo.png"
                    alt="NgaruSpatial Logo"
                    className="h-8 w-8 object-contain transform scale-150
          transition-transform duration-300 hover:scale-200"
                />
                <h1 className="text-2xl font-bold">NgaruSpatial</h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6">
                {navLinks.map((link, i) => (
                    <a
                        key={i}
                        href={link.href}
                        className="flex items-center hover:text-blue-400 transition-colors"
                    >
                        {link.icon}
                        {link.name}
                    </a>
                ))}
            </nav>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
                <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="absolute top-16 right-4 bg-SeashellWhite text-DeepForestGreen rounded-lg shadow-lg p-4 flex flex-col space-y-4 md:hidden z-50">
                    {navLinks.map((link, i) => (
                        <a
                            key={i}
                            href={link.href}
                            onClick={() => setIsOpen(false)} // close menu on click
                            className="flex items-center hover:text-blue-500 transition-colors"
                        >
                            {link.icon}
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}
