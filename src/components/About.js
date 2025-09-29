export default function About() {
    return (
        <section id="about" className="p-10 bg-gray-100">
            <div className="max-w-5xl mx-auto mb-16">
                {/* About Me Title */}
                <h2 className="text-3xl font-bold mb-8 text-center text-DesaturatedTeal">About Me</h2>

                {/* About Layout with Flex */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
                    {/* About Image */}
                    <img
                        src="mungaru.jpg"
                        alt="Henry Ngaruiya"
                        className="w-40 h-30 object-cover rounded-full shadow-md md:mt-2"
                    />

                    {/* About Me Text */}
                    <div className="text-center md:text-left max-w-2xl">
                        <p className="text-DesaturatedTeal-700">
                            I’m Henry Ngaruiya, a Geospatial Scientist and Front-End Developer passionate about remote sensing,
                            spatial data analysis and visualization, cartography, and survey.
                            With skills also in UI/UX and graphics design, I craft solutions that merge data,
                            design, and technology into impactful digital experiences.
                            This portfolio showcases my skills, projects, and achievements as a
                            geospatial scientist.
                        </p>
                    </div>
                </div>
            </div>

            {/* My Journey Section */}
            <div className="max-w-3xl mx-auto mb-12 border-l-4 border-blue-500 pl-6 bg-white p-8 rounded-2xl shadow text-left">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-DesaturatedTeal">
                    🚀 My Journey
                </h3>
                <p className="text-gray-700 leading-relaxed">
                    My journey began in the world of geospatial science Five years ago, where I explored
                    the power of maps and data to solve real-world problems. Along the way,
                    I developed a strong passion for frontend development, UI/UX, and
                    graphic design — because I believe that data should not only be accurate
                    but also intuitive, engaging, and beautifully presented.
                </p>
            </div>

            {/* Skills Section */}
            <div className="bg-white p-8 rounded-2xl shadow max-w-5xl mx-auto mb-12">
                <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2 justify-center text-DesaturatedTeal">
                    🎯 Skills & Expertise
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: "Geospatial Science", desc: "Spatial analysis, Remote Sensing, Cartography" },
                        { title: "Data Analytics", desc: "Data Aquisition, cleaning, Analysis, visuaization" },
                        { title: "Frontend Development", desc: "React, JavaScript, HTML/CSS, Responsive Design" },
                        { title: "UI/UX Design", desc: "Wireframing, Prototyping, User Research" },
                    ].map((skill, idx) => (
                        <div
                            key={idx}
                            className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <h4 className="font-semibold text-lg mb-2">{skill.title}</h4>
                            <p className="text-gray-600 text-sm">{skill.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tools I Use Section */}
            <div className="bg-white p-10 rounded-2xl shadow max-w-6xl mx-auto">
                <h3 className="text-2xl font-semibold mb-8 text-center text-DesaturatedTeal">
                    🛠️ Tools I Prowess at.
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            category: "🗺️ Spatial Analysis",
                            tools: ["ArcGIS Pro", "QGIS", "GRASS GIS", "PostGIS"],
                        },
                        {
                            category: "🛰️ Remote Sensing",
                            tools: ["Google Earth Engine", "ENVI", "ERDAS Imagine", "SNAP"],
                        },
                        {
                            category: "📐 Cartography",
                            tools: ["ArcMap", "QGIS Print Composer", "Illustrator", "Mapbox Studio"],
                        },
                        {
                            category: "📊 Data collection and Analytics",
                            tools: ["Python (Pandas, GeoPandas)", "Excel", "Power BI", "ODK Collect", "Survey 123", "SW maps"],
                        },
                        {
                            category: "🎨 Design",
                            tools: ["Adobe Illustrator", "Photoshop", "Figma", "Canva"],
                        },
                        {
                            category: "💻 Frontend Development",
                            tools: ["React", "TailwindCSS", "JavaScript", "HTML5 & CSS3"],
                        },
                    ].map((section, idx) => (
                        <div
                            key={idx}
                            className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition flex flex-col"
                        >
                            <h4 className="font-semibold text-lg mb-4 text-DesaturatedTeal">
                                {section.category}
                            </h4>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                {section.tools.map((tool, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-DesaturatedTeal rounded-full"></span>
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
