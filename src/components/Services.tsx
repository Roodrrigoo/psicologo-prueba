import { Users, UserCheck, Brain, HeartPulse, Target, MessageCircle, ArrowRight } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'Terapia Individual',
            description: 'Sesiones personalizadas para trabajar ansiedad, depresión, estrés y crecimiento personal.',
            features: ['Sesiones de 50 min', 'Enfoque personalizado', 'Herramientas prácticas'],
            color: 'from-blue-500 to-cyan-500',
            href: '#agenda'
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: 'Terapia de Pareja',
            description: 'Mejora la comunicación, resolución de conflictos y reconstrucción de la conexión emocional.',
            features: ['Comunicación efectiva', 'Resolución de conflictos', 'Reconexión emocional'],
            color: 'from-purple-500 to-pink-500',
            href: '#contacto'
        },
        {
            icon: <UserCheck className="w-8 h-8" />,
            title: 'Terapia Familiar',
            description: 'Intervenciones para mejorar dinámicas familiares y fortalecer las relaciones.',
            features: ['Dinámicas familiares', 'Límites saludables', 'Comunicación familiar'],
            color: 'from-green-500 to-emerald-500',
            href: '#contacto'
        },
        {
            icon: <HeartPulse className="w-8 h-8" />,
            title: 'Manejo de Estrés',
            description: 'Técnicas y estrategias para manejar el estrés laboral y personal de manera efectiva.',
            features: ['Técnicas de relajación', 'Mindfulness', 'Gestión emocional'],
            color: 'from-orange-500 to-red-500',
            href: '#agenda'
        },
        {
            icon: <Target className="w-8 h-8" />,
            title: 'Orientación Vocacional',
            description: 'Ayuda para descubrir tu verdadera vocación y tomar decisiones profesionales acertadas.',
            features: ['Evaluación de aptitudes', 'Plan de carrera', 'Desarrollo profesional'],
            color: 'from-yellow-500 to-amber-500',
            href: '#contacto'
        },
        {
            icon: <MessageCircle className="w-8 h-8" />,
            title: 'Terapia Online',
            description: 'Sesiones a distancia con la misma calidad y confidencialidad que la terapia presencial.',
            features: ['Desde tu hogar', 'Horarios flexibles', 'Misma efectividad'],
            color: 'from-indigo-500 to-blue-500',
            href: '#agenda'
        }
    ];

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId.replace('#', ''));
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="servicios" className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full font-medium mb-4">
            Mis Servicios
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Enfoques Terapéuticos{' '}
                        <span className="text-primary-600">Especializados</span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Ofrezco una variedad de servicios psicológicos adaptados a tus necesidades específicas,
                        utilizando métodos basados en evidencia científica.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100
                         hover:border-transparent hover:shadow-2xl transition-all duration-500
                         hover:-translate-y-2 animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${service.color} mb-6`}>
                                <div className="text-white">{service.icon}</div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-6">{service.description}</p>
                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-gray-700">
                                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button
                                onClick={() => scrollToSection(service.href)}
                                className="flex items-center text-primary-600 font-medium hover:text-primary-700
                         transition-colors duration-200 group-hover:translate-x-2
                         transform transition-transform duration-200"
                            >
                                Más información
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <button
                        onClick={() => scrollToSection('agenda')}
                        className="btn-primary inline-flex items-center space-x-2 group"
                    >
                        <span>Ver Todos Los Horarios Disponibles</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Services;