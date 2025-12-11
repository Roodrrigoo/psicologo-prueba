import { Award, BookOpen, Globe, Users, CheckCircle, Target, Brain } from 'lucide-react';
import psicologoImg from '../assets/psicologo.jpg';

const About = () => {
    const credentials = [
        { icon: <Award className="w-6 h-6" />, title: 'Licenciatura en Psicología', subtitle: 'UNAM - Mención Honorífica' },
        { icon: <BookOpen className="w-6 h-6" />, title: 'Maestría en TCC', subtitle: 'Universidad Anáhuac - Excelencia Académica' },
        { icon: <Globe className="w-6 h-6" />, title: 'Certificación Internacional', subtitle: 'Federación Mundial de TCC' },
        { icon: <Users className="w-6 h-6" />, title: 'Miembro Activo', subtitle: 'Colegio Mexicano de Psicólogos' },
    ];

    const specializations = [
        'Terapia Cognitivo-Conductual',
        'Mindfulness y Meditación',
        'Terapia de Aceptación y Compromiso',
        'Psicología Positiva',
        'Terapia Familiar Sistémica',
        'Neuropsicología Clínica'
    ];

    return (
        <section id="sobre-mi" className="section-padding bg-gradient-to-b from-white to-primary-50/30">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full font-medium mb-4 animate-pulse-slow">
            Mi Historia y Credenciales
          </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Conoce al Psicólogo Detrás del{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
              Cambio Transformador
            </span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Más de 15 años dedicados al estudio y práctica de la psicología clínica con excelencia y pasión.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Image */}
                    <div className="relative animate-slide-in-left">
                        <div className="relative group">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src={psicologoImg}
                                    alt="Psic. Rubén Pedro en su consultorio"
                                    className="w-full h-[600px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                                {/* Overlay Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="flex items-center space-x-3 mb-4">
                                            <Target className="w-8 h-8 text-primary-600" />
                                            <div>
                                                <h4 className="font-bold text-gray-900">Especialización</h4>
                                                <p className="text-sm text-gray-600">Terapia Cognitivo-Conductual</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700">
                                            "Cada persona tiene la capacidad de transformar su vida. Mi rol es guiarte en ese camino."
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-r from-primary-400/40 to-secondary-400/40 rounded-full blur-2xl animate-float -z-10"></div>
                            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-accent-400/30 to-primary-400/30 rounded-full blur-2xl animate-float-delayed -z-10"></div>
                        </div>

                        {/* Stats Card */}
                        <div className="absolute -bottom-8 left-8 bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-6 rounded-2xl shadow-2xl animate-fade-in-up delay-300">
                            <div className="flex items-center space-x-4">
                                <Brain className="w-10 h-10" />
                                <div>
                                    <div className="text-2xl font-bold">15,000+</div>
                                    <div className="text-sm opacity-90">Horas de Terapia</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Content */}
                    <div className="animate-slide-in-right">
                        <div className="mb-10">
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">
                                Psic. Rubén Pedro{' '}
                                <span className="text-primary-600">Maldonado Sánchez</span>
                            </h3>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Mi pasión por la psicología comenzó hace más de 15 años, cuando descubrí el poder transformador
                                de la terapia cognitivo-conductual. Desde entonces, me he dedicado a ayudar a cientos de personas
                                a superar sus desafíos emocionales y construir vidas más plenas y significativas.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Creo en un enfoque integral que combina la evidencia científica con la calidez humana.
                                Cada sesión es un espacio seguro donde puedes expresarte libremente y trabajar hacia
                                tus metas personales con acompañamiento profesional y empatía genuina.
                            </p>
                        </div>

                        {/* Credentials */}
                        <div className="mb-10">
                            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <Award className="w-6 h-6 mr-2 text-primary-600" />
                                Credenciales Académicas
                            </h4>
                            <div className="grid md:grid-cols-2 gap-6">
                                {credentials.map((cred, index) => (
                                    <div
                                        key={index}
                                        className="bg-white p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="flex items-start space-x-4">
                                            <div className="p-3 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                                <div className="text-primary-600">{cred.icon}</div>
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 mb-1">{cred.title}</h5>
                                                <p className="text-sm text-gray-600">{cred.subtitle}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Specializations */}
                        <div>
                            <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <CheckCircle className="w-6 h-6 mr-2 text-accent-600" />
                                Especializaciones
                            </h4>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {specializations.map((spec, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:translate-x-2 group"
                                    >
                                        <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
                                        <span className="text-gray-700 group-hover:text-primary-600 transition-colors">{spec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button className="mt-10 btn-primary group">
                            <span>Conocer Mi Metodología de Trabajo</span>
                            <Brain className="w-5 h-5 ml-2 inline group-hover:animate-wiggle" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;