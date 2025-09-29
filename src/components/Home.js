export default function Home() {
    return (
        <section
            className="relative min-h-screen bg-cover bg-center flex items-center py-16 md:py-0"
            style={{ backgroundImage: "url('background2.png')" }} // replace with your background
        >
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            {/* Content container */}
            <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Left side - text */}
                <div className="backdrop-blur-md bg-white/10 p-6 md:p-10 rounded-3xl shadow-xl max-w-lg">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                        Holla!, <br /> Welcome to my{" "}
                        <span className="text-DeepForestGreen">GIS Stories</span>.
                    </h1>
                    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
                        I craft solutions that merge <span className="text-DeepForestGreen font-semibold">GIS data</span>,
                        design, and technology into impactful digital experiences.
                    </p>

                    {/* Buttons */}
                    <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
                        <a
                            href="#projects"
                            className="px-6 py-3 bg-DeepForestGreen text-white font-medium rounded-lg shadow-md hover:bg-teal-600 transition"
                        >
                            See My Work
                        </a>
                        <a
                            href="https://www.fiverr.com/s/XL6Eyv0" // replace with your Fiverr link
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition"
                        >
                            Hire Me
                        </a>
                    </div>
                </div>

                {/* Right side - globe with fading shadows */}
                <div className="flex-1 mt-6 md:mt-0 flex justify-center md:justify-end relative overflow-visible">
                    <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] -translate-y-6">
                        {/* Round shadow / halo */}
                        <div
                            className="absolute inset-0 rounded-full pointer-events-none z-8"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(0, 73, 67, 0.5) 30%, rgba(0, 65, 59, 0.25) 70%, rgba(0, 43, 39, 0.1) 90%, transparent 100%)",
                                filter: "blur(60px)",
                            }}
                        />

                        {/* Floor shadow */}
                        <div
                            className="absolute left-1/2 transform -translate-x-1/2 -bottom-12 rounded-full pointer-events-none z-0"
                            style={{
                                width: "28rem",
                                height: "8rem",
                                background:
                                    "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.25) 70%, transparent 100%)",
                                filter: "blur(25px)",
                            }}
                        />

                        {/* Globe image */}
                        <img
                            src="HomePage image_11zon.webp"
                            alt="GIS Globe with Satellites"
                            className="relative w-full h-full object-contain rounded-full z-30"
                        />
                    </div>
                </div>

            </div>

            {/* Scroll down arrow */}
            <div className="absolute bottom-6 w-full flex justify-center">
                <a href="#about" className="animate-bounce text-white text-3xl">↓</a>
            </div>
        </section>
    );
}
