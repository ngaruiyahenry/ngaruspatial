import { useState, useEffect } from "react";
import { FaArrowRight, FaArrowLeft, FaTimes, FaFilePdf, FaVideo } from "react-icons/fa";

const projects = [
    {
        title: "Ngere Tea Factory Catchment Mapping",
        desc: "Mapped all the essential features that directly impact Ngere Tea Factory operations.",
        img: "ngere.png",
        details: `
      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Background</h3>
      <p class="mb-4">
        Ngere Tea Factory, located in Murang’a County, Kenya, relies on thousands of smallholder farmers 
        whose farms are spread across the surrounding catchment. Mapping the catchment helps in 
        understanding logistics, resource allocation, and environmental sustainability.
      </p>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Objectives</h3>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li>Delineate the Ngere Tea Factory catchment boundary using Field data collection.</li>
        <li>Identify and map infrastructure such as roads, tea buying centers, health centers, and learning institutions.</li>
        <li>Map natural resources such as rivers, forests, and Ndaikini Dam.</li>
      </ul>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Data Sources</h3>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li>Survey of Kenya – Administrative boundaries</li>
        <li>SRTM 30m DEM</li>
        <li>OpenStreetMap contributors</li>
        <li>Google Earth Pro imagery</li>
      </ul>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Methodology</h3>
      <ol class="list-decimal pl-5 mb-4 space-y-1">
        <li><strong>Catchment Delineation:</strong> Field data collection of boundary points and sketching the polygons in G.E Pro.</li>
        <li><strong>Feature Mapping:</strong> Rivers, roads, and public amenities from OSM and Google Earth.Tea buying centers were obtained through field data collection</li>
        <li><strong>Cartographic Design:</strong> Map layouts with legend, north arrow, and inset maps (understandable by workers, staff, and anyone without the GIS skills).</li>
      </ol>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Findings & Insights</h3>
      <p class="mb-4">
        The Ngere catchment has a dense river network and a huge water reservoir, Ndaikini Dam. Roads range from tarmac to murram, 
        affecting tea collection efficiency. Institutions and ecological zones (Kimakia Forest) were mapped.
      </p>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Impact</h3>
      <p class="mb-4">
        The mapping project gave Ngere Tea Factory a geospatial decision-support tool for better logistics, 
        planning, and sustainability management.
      </p>

      <h3 class="text-lg font-semibold text-DesaturatedTeal mb-2">Tools & Technologies used</h3>
      <ul class="list-disc pl-5 space-y-1">
        <li>QGIS 3.16 and Arc map 10.8 – Hydrology & maps</li>
        <li>ArcGIS Pro – Spatial analysis</li>
        <li>Google Earth Pro – Ground truthing</li>
        <li>OpenStreetMap – Roads & institutions</li>
      </ul>
    `,
        gallery: ["ngere.png", "NGERE TF CATCHMENT AREA.png"],
        pdf: "NGERE TF CATCHMENT AREA FINAL.pdf",
        video: "mapping_demo.mp4",
        features: ["ArcGIS Pro", "QGIS", "Field Data Collection", "Cartographic Design"],
    },
    // other projects here...
    {
        title: "Remote Sensing Analysis",
        desc: "Analyzed satellite imagery with ML google earth engine.",
        img: "remotesensing2.png",
        details: "Workflow: preprocessing satellite imagery, classification with ML, validation, and results applied in forestry and agriculture.",
        gallery: ["remotesensing2.png", "MURANGA COUNTY LST MAPS.png"],
        pdf: "remote_sensing.pdf",
        video: "remote_sensing_demo.mp4",
        features: ["Google Earth Engine", "Sentinel-2 Data", "Supervised Classification"]
    },
    {
        title: "Web GIS Dashboard",
        desc: "Developed an interactive web-based GIS dashboard for data visualization.",
        img: "dash.png",
        details: "Dashboard development with Leaflet, Mapbox, and D3.js for visual analytics. Includes charts, filters, and real-time updates.",
        gallery: ["dash.png", "dash2.png"],
        pdf: null,
        video: "dashboard_demo.mp4",
        features: ["Leaflet", "Mapbox", "D3.js", "REST API"]
    },
    {
        title: "UI/UX Map Design",
        desc: "Created user-centered geospatial interfaces and custom map designs.",
        img: "uiux.png",
        details: "Designed intuitive map UIs for both desktop and mobile, focusing on accessibility, color schemes, and smooth interactions.",
        gallery: ["uiux.png", "uiux2.png"]
    },
    {
        title: "Drone Survey",
        desc: "Executed drone-based photogrammetry and terrain modeling.",
        img: "drone survey.png",
        details: "Drone data capture, 3D modeling, orthomosaics, and digital elevation models (DEMs) created with Pix4D and Agisoft.",
        gallery: ["drone survey.png", "drone2.png"]
    },
    {
        title: "Mobile GIS App",
        desc: "Built a mobile GIS app for data collection in the field.",
        img: "mobile GIS app.png",
        details: "Cross-platform GIS app (React Native) with offline data collection, GPS tracking, and real-time sync to central database.",
        gallery: ["mobile GIS app.png", "mobile2.png"]
    },
    {
        title: "3D Terrain Visualization",
        desc: "Created immersive 3D terrain and city visualizations.",
        img: "3DSurface.png",
        details: "3D terrain rendering using CesiumJS and Blender, applied for city planning and environmental studies.",
        gallery: ["3DSurface.png", "3D2.png"]
    },
    {
        title: "Geostatistical Analysis",
        desc: "Performed advanced spatial statistics and predictive modeling.",
        img: "geostatistical analysis.png",
        details: "Spatial autocorrelation, Kriging interpolation, hotspot analysis, and predictive modeling of environmental data.",
        gallery: ["geostatistical analysis.png", "geostat2.png"]
    }
];

export default function Projects() {
    const [page, setPage] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);
    const [fullscreenImg, setFullscreenImg] = useState(null);

    const itemsPerPage = 4;
    const totalPages = Math.ceil(projects.length / itemsPerPage);

    // Prevent background scroll when modal is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [selectedProject]);

    return (
        <section id="projects" className="p-10 relative overflow-hidden">
            <h2 className="text-3xl font-bold mb-6 text-center text-DesaturatedTeal">
                Projects
            </h2>

            {/* Slider wrapper */}
            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-700"
                    style={{ transform: `translateX(-${page * 100}%)` }}
                >
                    {Array.from({ length: totalPages }).map((_, pageIndex) => (
                        <div
                            key={pageIndex}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-shrink-0 w-full"
                        >
                            {projects
                                .slice(
                                    pageIndex * itemsPerPage,
                                    pageIndex * itemsPerPage + itemsPerPage
                                )
                                .map((p, i) => (
                                    <div
                                        key={i}
                                        className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg flex flex-col cursor-pointer"
                                        onClick={() => setSelectedProject(p)}
                                    >
                                        <img
                                            src={p.img}
                                            alt={p.title}
                                            className="w-full h-48 object-cover rounded-xl mb-4"
                                        />
                                        <h3 className="text-xl font-semibold text-DesaturatedTeal mb-2">
                                            {p.title}
                                        </h3>
                                        <p className="text-gray-600">{p.desc}</p>
                                    </div>
                                ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            {page > 0 && (
                <button
                    onClick={() => setPage((prev) => prev - 1)}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-SeashellWhite shadow-md p-3 rounded-full hover:bg-gray-100"
                >
                    <FaArrowLeft className="text-blue-500" />
                </button>
            )}
            {page < totalPages - 1 && (
                <button
                    onClick={() => setPage((prev) => prev + 1)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white shadow-md p-3 rounded-full hover:bg-gray-100 animate-pulse"
                >
                    <FaArrowRight className="text-blue-500" />
                </button>
            )}

            {/* Modal for project details */}
            {selectedProject && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
                        >
                            <FaTimes size={20} />
                        </button>
                        <h3 className="text-2xl font-bold text-DesaturatedTeal mb-4">
                            {selectedProject.title}
                        </h3>

                        {/* Gallery images */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            {selectedProject.gallery.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    loading="lazy"
                                    alt={`${selectedProject.title} screenshot ${index + 1}`}
                                    className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
                                    onClick={() => setFullscreenImg(img)}
                                />
                            ))}
                        </div>

                        {/* Rich HTML details */}
                        <div
                            className="text-gray-700 leading-relaxed space-y-3"
                            dangerouslySetInnerHTML={{ __html: selectedProject.details }}
                        />

                        {/* Features list */}
                        {selectedProject.features && (
                            <ul className="list-disc list-inside mb-4 text-gray-600">
                                {selectedProject.features.map((f, i) => (
                                    <li key={i}>{f}</li>
                                ))}
                            </ul>
                        )}

                        {/* PDF + Video links */}
                        <div className="flex gap-4 mt-4">
                            {selectedProject.pdf && (
                                <a
                                    href={selectedProject.pdf}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-red-600 hover:underline"
                                >
                                    <FaFilePdf /> View Map (PDF)
                                </a>
                            )}
                            {selectedProject.video && (
                                <a
                                    href={selectedProject.video}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-blue-600 hover:underline"
                                >
                                    {/*<FaVideo /> Watch Demo (Video)*/}
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Fullscreen Image Viewer */}
                    {fullscreenImg && (
                        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60]">
                            <img
                                src={fullscreenImg}
                                alt="fullscreen"
                                className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
                            />
                            <button
                                onClick={() => setFullscreenImg(null)}
                                className="absolute top-4 right-6 text-white text-3xl font-bold"
                            >
                                ×
                            </button>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
