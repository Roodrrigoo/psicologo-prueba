import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica para enviar el formulario
        alert('¡Gracias por tu mensaje! Te contactaré pronto.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contacto" className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium mb-4">
            Contacto
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Agenda Tu{' '}
                        <span className="text-primary-600">Primera Consulta</span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Estoy aquí para ayudarte. Contáctame para agendar una cita o resolver cualquier duda.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="animate-slide-up">
                        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">Información de Contacto</h3>

                            <div className="space-y-6 mb-8">
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white rounded-xl shadow-sm">
                                        <Phone className="w-6 h-6 text-primary-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Teléfono</h4>
                                        <a href="tel:+525512345678" className="text-gray-600 hover:text-primary-600">
                                            55 1234 5678
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white rounded-xl shadow-sm">
                                        <Mail className="w-6 h-6 text-primary-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Email</h4>
                                        <a href="mailto:contacto@psicologoruben.com" className="text-gray-600 hover:text-primary-600">
                                            contacto@psicologoruben.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white rounded-xl shadow-sm">
                                        <MapPin className="w-6 h-6 text-primary-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Consultorio</h4>
                                        <p className="text-gray-600">
                                            Colonia Roma Norte, CDMX<br />
                                            Consulta presencial y online
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white rounded-xl shadow-sm">
                                        <Clock className="w-6 h-6 text-primary-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Horarios</h4>
                                        <p className="text-gray-600">
                                            Lunes a Viernes: 9:00 - 20:00<br />
                                            Sábados: 10:00 - 14:00
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl p-6 shadow-sm">
                                <div className="flex items-center space-x-3 mb-4">
                                    <MessageCircle className="w-6 h-6 text-primary-600" />
                                    <h4 className="font-bold text-gray-900">¿Por qué elegirme?</h4>
                                </div>
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-600">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                                        Atención personalizada y confidencial
                                    </li>
                                    <li className="flex items-center text-gray-600">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                                        Enfoques basados en evidencia científica
                                    </li>
                                    <li className="flex items-center text-gray-600">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                                        Flexibilidad de horarios y modalidades
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Envíame un Mensaje</h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Nombre Completo
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                             focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Tu nombre"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                               focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                            placeholder="tu@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                            Teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                               focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                            placeholder="55 1234 5678"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                        Mensaje
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                             focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Cuéntame cómo puedo ayudarte..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary w-full flex items-center justify-center space-x-2"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    <span>Enviar Mensaje</span>
                                </button>

                                <p className="text-sm text-gray-500 text-center">
                                    Te contactaré en menos de 24 horas. Tu privacidad está completamente protegida.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;