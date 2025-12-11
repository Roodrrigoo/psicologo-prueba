import { Brain, Heart, Shield, ArrowRight, Sparkles, Calendar } from 'lucide-react';
import psicologoImg from '../assets/psicologo.jpg';

const Hero = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId.replace('#', ''));
        if (element) {
            const offset = 80; // Ajuste para el header fijo
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const handleAgendarConsulta = () => {
        scrollToSection('agenda');
    };

    const handleVerEnfoque = () => {
        scrollToSection('enfoque');
    };

    const handleContactoClick = () => {
        scrollToSection('contacto');
    };

    return (
        <section id="inicio" className="relative section-padding pt-32 md:pt-40 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-primary-300/30 to-secondary-300/30 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-accent-300/20 to-primary-300/20 rounded-full blur-3xl animate-float-delayed"></div>
            </div>

            <div className="container-custom relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-slide-in-left">
                        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full font-medium mb-6 animate-pulse-slow">
                            <Sparkles className="w-4 h-4 text-primary-600" />
                            <span className="text-primary-700">Psicología con Excelencia Profesional</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                            Transforma Tu{' '}
                            <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600">
                  Bienestar Emocional
                </span>
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-shimmer bg-[length:200%_100%]"></div>
              </span>
                        </h1>

                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Soy el <span className="font-bold text-primary-700">Psic. Rubén Pedro Maldonado Sánchez</span>,
                            especialista en terapia cognitivo-conductual con más de 15 años de experiencia ayudando a personas
                            a superar desafíos emocionales y alcanzar una vida plena y significativa en la Ciudad de México.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <button
                                onClick={handleAgendarConsulta}
                                className="btn-primary group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="relative flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Agendar Consulta Gratuita</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>

                            <button
                                onClick={handleVerEnfoque}
                                className="btn-secondary group"
                            >
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Ver Mi Enfoque Terapéutico
                </span>
                                <ArrowRight className="w-5 h-5 ml-2 text-primary-600 inline group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6">
                            <div
                                onClick={() => scrollToSection('testimonios')}
                                className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                            >
                                <div className="flex items-center justify-center space-x-2 mb-2">
                                    <Heart className="w-6 h-6 text-secondary-600 group-hover:animate-pulse" />
                                    <span className="text-2xl font-bold text-gray-900">500+</span>
                                </div>
                                <p className="text-sm text-gray-600">Pacientes Satisfechos</p>
                            </div>

                            <div
                                onClick={() => scrollToSection('sobre-mi')}
                                className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                            >
                                <div className="flex items-center justify-center space-x-2 mb-2">
                                    <Brain className="w-6 h-6 text-primary-600 group-hover:animate-wiggle" />
                                    <span className="text-2xl font-bold text-gray-900">15+</span>
                                </div>
                                <p className="text-sm text-gray-600">Años de Experiencia</p>
                            </div>

                            <div
                                onClick={handleContactoClick}
                                className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                            >
                                <div className="flex items-center justify-center space-x-2 mb-2">
                                    <Shield className="w-6 h-6 text-accent-600 group-hover:animate-bounce-slow" />
                                    <span className="text-2xl font-bold text-gray-900">100%</span>
                                </div>
                                <p className="text-sm text-gray-600">Confidencialidad</p>
                            </div>
                        </div>

                        {/* Quick Contact Info */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <a
                                href="tel:+525512345678"
                                className="inline-flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
                            >
                                <div className="p-2 bg-primary-100 rounded-lg">
                                    <Brain className="w-5 h-5 text-primary-600" />
                                </div>
                                <span className="font-medium">55 1234 5678</span>
                            </a>

                            <div className="hidden sm:block text-gray-400">•</div>

                            <button
                                onClick={handleContactoClick}
                                className="inline-flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
                            >
                                <div className="p-2 bg-secondary-100 rounded-lg">
                                    <Heart className="w-5 h-5 text-secondary-600" />
                                </div>
                                <span className="font-medium">contacto@rubenpedro-psicologo.com</span>
                            </button>
                        </div>
                    </div>

                    {/* Profile Image Section */}
                    <div className="relative animate-slide-in-right">
                        <div className="relative z-10">
                            <div className="relative group">
                                {/* Main Image Container */}
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src={psicologoImg}
                                        alt="Psic. Rubén Pedro Maldonado Sánchez"
                                        className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                                    {/* Floating Badge */}
                                    <div className="absolute -top-6 -right-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-6 rounded-2xl shadow-2xl animate-bounce-slow group-hover:animate-wiggle cursor-pointer"
                                         onClick={() => scrollToSection('sobre-mi')}
                                    >
                                        <div className="text-center">
                                            <div className="text-3xl font-bold">PhD</div>
                                            <div className="text-xs font-medium">Psicología Clínica</div>
                                        </div>
                                    </div>

                                    {/* Bottom Info Card */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                        <div className="text-white">
                                            <h3 className="text-2xl font-bold mb-2">Psic. Rubén Pedro</h3>
                                            <p className="text-primary-200 font-medium">Especialista en Terapia Cognitivo-Conductual</p>
                                            <div className="flex items-center mt-4 space-x-4">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                                                    <span className="text-sm">Disponible para nuevas consultas</span>
                                                </div>
                                            </div>

                                            <button
                                                onClick={handleAgendarConsulta}
                                                className="mt-4 inline-flex items-center space-x-2 bg-white text-primary-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                                            >
                                                <Calendar className="w-4 h-4" />
                                                <span>Ver Horarios Disponibles</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-primary-400/30 to-secondary-400/30 rounded-3xl rotate-45 blur-xl animate-float"></div>
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-accent-400/20 to-primary-400/20 rounded-full blur-xl animate-float-delayed"></div>

                                {/* Animated Border */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-500 -z-10"></div>
                            </div>
                        </div>

                        {/* Floating Elements with Click Actions */}
                        <div
                            onClick={() => scrollToSection('servicios')}
                            className="absolute top-10 -left-10 w-20 h-20 bg-gradient-to-r from-primary-300 to-secondary-300 rounded-full animate-pulse-slow opacity-60 -z-10 cursor-pointer hover:opacity-80 transition-opacity"
                        ></div>

                        <div
                            onClick={() => scrollToSection('enfoque')}
                            className="absolute bottom-10 -right-10 w-24 h-24 bg-gradient-to-r from-accent-300 to-primary-300 rounded-full animate-pulse-slow delay-1000 opacity-60 -z-10 cursor-pointer hover:opacity-80 transition-opacity"
                        ></div>

                        {/* Info Card - Sesiones Online */}
                        <div
                            onClick={() => scrollToSection('agenda')}
                            className="absolute -bottom-4 left-4 bg-white p-4 rounded-xl shadow-lg animate-slide-up delay-500 cursor-pointer group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-primary-100 rounded-lg group-hover:scale-110 transition-transform">
                                    <Brain className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Sesiones Online</p>
                                    <p className="text-sm text-gray-600">Disponibles</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="mt-16 text-center animate-fade-in-up delay-1000">
                    <button
                        onClick={() => scrollToSection('servicios')}
                        className="inline-flex flex-col items-center text-gray-500 hover:text-primary-600 transition-colors group"
                    >
                        <span className="text-sm font-medium mb-2">Conoce mis servicios</span>
                        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center group-hover:border-primary-600 transition-colors">
                            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce-slow group-hover:bg-primary-600"></div>
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;