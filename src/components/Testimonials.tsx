import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            name: 'María González',
            role: 'Paciente - 8 meses en terapia',
            content: 'El Psic. Rubén me ayudó a superar una ansiedad que tenía desde hace años. Su enfoque es increíblemente efectivo y su calidez humana hace que te sientas en confianza desde la primera sesión.',
            rating: 5,
            image: 'MG'
        },
        {
            name: 'Carlos Rodríguez',
            role: 'Terapia de pareja',
            content: 'Gracias a la terapia con el Psic. Maldonado, mi esposa y yo pudimos reconstruir nuestra relación. Aprendimos a comunicarnos de manera sana y respetuosa.',
            rating: 5,
            image: 'CR'
        },
        {
            name: 'Ana Sánchez',
            role: 'Orientación vocacional',
            content: 'No sabía qué estudiar y estaba muy confundida. Con las sesiones de orientación vocacional descubrí mi verdadera pasión. ¡Ahora estudio lo que amo!',
            rating: 5,
            image: 'AS'
        },
        {
            name: 'Roberto Torres',
            role: 'Manejo de estrés laboral',
            content: 'El estrés del trabajo me estaba afectando la salud. Con las técnicas que aprendí en terapia, ahora manejo mucho mejor la presión y tengo una mejor calidad de vida.',
            rating: 5,
            image: 'RT'
        }
    ];

    return (
        <section id="testimonios" className="section-padding bg-gradient-to-b from-white to-primary-50">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium mb-4">
            Testimonios
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Historias de{' '}
                        <span className="text-primary-600">Transformación</span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Descubre las experiencias de personas que han logrado cambios significativos en sus vidas.
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <Quote className="absolute -top-6 -left-6 w-12 h-12 text-primary-200 -z-10" />

                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl animate-fade-in">
                        <div className="flex items-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full
                            flex items-center justify-center text-white font-bold text-xl mr-4">
                                {testimonials[activeIndex].image}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{testimonials[activeIndex].name}</h3>
                                <p className="text-gray-600">{testimonials[activeIndex].role}</p>
                                <div className="flex mt-2">
                                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <p className="text-lg text-gray-700 italic mb-8">
                            "{testimonials[activeIndex].content}"
                        </p>

                        <div className="flex justify-center space-x-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        index === activeIndex
                                            ? 'bg-primary-600 w-8'
                                            : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    <Quote className="absolute -bottom-6 -right-6 w-12 h-12 text-secondary-200 -z-10 rotate-180" />
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
                        <p className="text-gray-700 font-medium">Satisfacción de pacientes</p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
                        <p className="text-gray-700 font-medium">Años de experiencia</p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
                        <p className="text-gray-700 font-medium">Pacientes atendidos</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;