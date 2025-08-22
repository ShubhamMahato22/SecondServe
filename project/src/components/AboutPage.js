import React from 'react';

const AboutPage = () => {
    return (
        <section className="py-16 fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">🌱 About SecondServe</h2>
                    <p className="text-xl text-gray-600">Connecting surplus food to those who need it most</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                    <p className="text-gray-600 mb-6">
                        SecondServe is dedicated to eliminating food waste while addressing food insecurity in our communities.
                        We create a seamless connection between food establishments with surplus food and organizations that serve those in need.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-800 mb-4">How We Make a Difference</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {[
                            {
                                icon: "🌍",
                                title: "Environmental Impact",
                                description: "Reducing food waste helps decrease methane emissions from landfills and conserves resources."
                            },
                            {
                                icon: "🤝",
                                title: "Community Support",
                                description: "Providing nutritious meals to NGOs, shelters, and community organizations."
                            },
                            {
                                icon: "💡",
                                title: "Smart Technology",
                                description: "Using technology to efficiently match surplus food with organizations in real-time."
                            },
                            {
                                icon: "📱",
                                title: "Easy to Use",
                                description: "Simple registration and ordering process for both food providers and recipients."
                            }
                        ].map((item, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className="text-green-600 text-xl">{item.icon}</div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                                    <p className="text-gray-600 text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h3>
                    <div className="bg-green-50 rounded-lg p-6">
                        <p className="text-gray-600 mb-4">Have questions or want to learn more about SecondServe?</p>
                        <div className="space-y-2">
                            <p className="text-sm"><strong>Email:</strong> info@secondserve.org</p>
                            <p className="text-sm"><strong>Phone:</strong> +1 (555) 123-FOOD</p>
                            <p className="text-sm"><strong>Address:</strong> 123 Green Street, Eco City, EC 12345</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPage;

