import { X, Brain, Heart, Target, Shield, BookOpen, Users } from 'lucide-react';

interface ApproachModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ApproachModal = ({ isOpen, onClose }: ApproachModalProps) => {
    if (!isOpen) return null;

    const methodologies = [
        {
            icon: <Brain className="w-8 h-8" />,
            title: "Terapia Cognitivo-Conductual (TCC)",
            description: "Enfoque basado en identificar y modificar patrones de pensamiento y comportamiento que generan malestar emocional.",
            techniques: [
                "Reestructuración cognitiva",
                "Exposición gradual",
                "Entrenamiento en habilidades sociales",
                "Regulación emocional"
            ]
        },
        {
            icon: <Heart className="w-8 h-8" />,
            title: "Psicología Humanista",
            description: "Enfoque centrado en el potencial humano, la autenticidad y el crecimiento personal desde una perspectiva empática.",
            techniques: [
                "Escucha activa y empática",
                "Aceptación incondicional positiva",
                "Desarrollo de autoconcepto",
                "Actualización del potencial"
            ]
        },
        {
            icon: <Target className="w-8 h-8" />,
            title: "Mindfulness y ACT",
            description: "Integración de técnicas de atención plena y terapia de aceptación y compromiso para mayor bienestar.",
            techniques: [
                "Meditación mindfulness",
                "Defusión cognitiva",
                "Valores personales",
                "Aceptación psicológica"
            ]
        }
    ];

    const principles = [
        { icon: <Shield />, title: "Confidencialidad", description: "Total privacidad y protección de tu información personal." },
        { icon: <Users />, title: "Empatía", description: "Espacio seguro donde te sientas comprendido y respetado." },
        { icon: <BookOpen />, title: "Evidencia Científica", description: "Métodos respaldados por investigación psicológica actual." },
        { icon: <Target />, title: "Personalización", description: "Enfoque adaptado a tus necesidades específicas y objetivos." }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-up">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-2xl z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl">
                                <Brain className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">Mi Enfoque Terapéutico</h3>
                                <p className="text-gray-600">Métodos y principios que guían mi práctica profesional</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8">
                    {/* Introducción */}
                    <div className="text-center max-w-3xl mx-auto">
                        <h4 className="text-3xl font-bold text-gray-900 mb-6">
                            Un Enfoque{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Integral y Personalizado
              </span>
                        </h4>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Creo en una psicología que combina lo mejor de diferentes enfoques terapéuticos,
                            adaptándome siempre a las necesidades únicas de cada persona. Mi metodología se
                            basa en evidencia científica pero mantiene la calidez humana que hace la diferencia.
                        </p>
                    </div>

                    {/* Principios Fundamentales */}
                    <div>
                        <h5 className="text-2xl font-bold text-gray-900 mb-8 text-center">Principios Fundamentales</h5>
                        <div className="grid md:grid-cols-2 gap-6">
                            {principles.map((principle, index) => (
                                <div
                                    key={index}
                                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-center space-x-4 mb-4">
                                        <div className="p-3 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg">
                                            <div className="text-primary-600">{principle.icon}</div>
                                        </div>
                                        <h6 className="text-xl font-bold text-gray-900">{principle.title}</h6>
                                    </div>
                                    <p className="text-gray-700">{principle.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Metodologías */}
                    <div>
                        <h5 className="text-2xl font-bold text-gray-900 mb-8 text-center">Metodologías que Utilizo</h5>
                        <div className="space-y-6">
                            {methodologies.map((method, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="flex items-start space-x-6">
                                        <div className={`p-4 rounded-xl bg-gradient-to-r ${index === 0 ? 'from-blue-500 to-cyan-500' : index === 1 ? 'from-purple-500 to-pink-500' : 'from-green-500 to-emerald-500'}`}>
                                            <div className="text-white">{method.icon}</div>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-xl font-bold text-gray-900 mb-3">{method.title}</h6>
                                            <p className="text-gray-700 mb-4">{method.description}</p>
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                {method.techniques.map((tech, techIndex) => (
                                                    <div key={techIndex} className="flex items-center space-x-2">
                                                        <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
                                                        <span className="text-gray-700">{tech}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Proceso Terapéutico */}
                    <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
                        <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">Mi Proceso de Trabajo</h5>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    1
                                </div>
                                <h6 className="font-bold text-gray-900 mb-2">Evaluación Inicial</h6>
                                <p className="text-gray-700">Comprendo tu situación actual y establecemos objetivos claros.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    2
                                </div>
                                <h6 className="font-bold text-gray-900 mb-2">Intervención Personalizada</h6>
                                <p className="text-gray-700">Aplicamos técnicas específicas para lograr tus objetivos.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    3
                                </div>
                                <h6 className="font-bold text-gray-900 mb-2">Seguimiento y Cierre</h6>
                                <p className="text-gray-700">Evaluamos el progreso y consolidamos los cambios logrados.</p>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center">
                        <button
                            onClick={() => {
                                onClose();
                                const event = new CustomEvent('openAppointmentModal');
                                window.dispatchEvent(event);
                            }}
                            className="btn-primary px-8 py-4 text-lg"
                        >
                            Agenda Tu Primera Sesión
                        </button>
                        <p className="text-gray-600 mt-4">
                            La primera consulta es gratuita y sin compromiso.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApproachModal;