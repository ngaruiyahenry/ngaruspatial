const testimonials = [
    {
        name: "Jane Doe",
        role: "GIS Analyst",
        img: "jane.jpg",
        text: "Working with Henry was an amazing experience! His geospatial expertise and eye for detail transformed our project completely.",
        rating: 5,
    },
    {
        name: "Mark Smith",
        role: "Frontend Developer",
        img: "mark.jpg",
        text: "Henry’s frontend skills brought our concepts to life with clean and modern designs. Highly recommend his work.",
        rating: 4,
    },
    {
        name: "Sophia Lee",
        role: "UI/UX Designer",
        img: "sophia.jpg",
        text: "His UI/UX designs are user-friendly and visually stunning. Our users loved the improved experience.",
        rating: 5,
    },
    {
        name: "David Kim",
        role: "Remote Sensing Specialist",
        img: "david.jpg",
        text: "Henry’s mastery in remote sensing and data visualization helped us unlock powerful insights. A true professional!",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="p-10 bg-gray-50">
            <h2 className="text-3xl font-bold mb-8 text-center text-DesaturatedTeal">
                Testimonials
            </h2>
            <h3 className="text-xl font-bold text-center text-DesaturatedTeal">
                Here are some of the clients i have assisted along the way.<span />
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {testimonials.map((t, i) => (
                    <div
                        key={i}
                        className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow"
                    >
                        <img
                            src={t.img}
                            alt={t.name}
                            className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-DesaturatedTeal"
                        />
                        <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
                        <div className="flex justify-center mb-2">
                            {Array.from({ length: t.rating }, (_, i) => (
                                <span key={i} className="text-yellow-400 text-xl">★</span>
                            ))}
                            {Array.from({ length: 5 - t.rating }, (_, i) => (
                                <span key={i} className="text-gray-300 text-xl">★</span>
                            ))}
                        </div>
                        <h3 className="text-lg font-semibold text-DesaturatedTeal">{t.name}</h3>
                        <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
