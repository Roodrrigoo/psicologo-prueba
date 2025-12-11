import { Brain, Heart, Target, Users, BookOpen, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Approach = () => {
    const methodologies = [
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'Terapia Cognitivo-Conductual (TCC)',
            description: 'Enfoque científico que ayuda a identificar y cambiar patrones de pensamiento y comportamiento negativos.',
            benefits: ['Basada en evidencia', 'Resultados medibles', 'Enfoque estructurado']
        },
        {
            icon: <Heart className="w-8 h-8" />,
            title: 'Psicología Humanista',
            description: 'Centrada en el potencial humano, la auto-realización y el crecimiento personal.',
            benefits: ['Enfoque en fortalezas', 'Relación terapéutica empática', 'Desarrollo del potencial']
        },
        {
            icon: <Target className="w-8 h-8" />,
            title: 'Terapia de Aceptación y Compromiso (ACT)',
            description: 'Enseña a aceptar lo que está fuera de nuestro control y comprometerse con acciones que enriquezcan la vida.',
            benefits: ['Aceptación psicológica', 'Valores personales', 'Mindfulness']
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: 'Enfoque Sistémico',
            description: 'Comprende a la persona dentro de sus sistemas relacionales (familia, trabajo, sociedad).',
            benefits: ['Visión holística', 'Dinámicas relacionales', 'Contexto social']
        }
    ];

    const processSteps = [
        {
            step: '1',
            title: 'Evaluación Inicial',
            description: 'Primera sesión para conocer tu historia, necesidades y establecer objetivos terapéuticos.'
        },
        {
            step: '2',
            title: 'Plan Personalizado',
            description: 'Diseño de un plan terapéutico adaptado a tus metas específicas y estilo de vida.'
        },
        {
            step: '3',
            title: 'Sesiones Semanales',
            description: 'Trabajo constante con herramientas prácticas y seguimiento del progreso.'
        },
        {
            step: '4',
            title: 'Evaluación y Ajuste',
            description: 'Revisión periódica de objetivos y ajuste de estrategias según tu evolución.'
        }
    ];

    return (
        <section id="enfoque" className="section-padding bg-gradient-to-b from-white to-primary-50">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full font-medium mb-4">
            Mi Enfoque Terapéutico
          </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Ciencia y{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
              Humanismo
            </span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Combino métodos basados en evidencia científica con un trato humano y empático para ofrecerte
                        una terapia efectiva y significativa.
                    </p>
                </div>

                <div className="mb-20">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Metodologías que Utilizo</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                        {methodologies.map((method, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group animate-slide-in-left"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="inline-flex p-4 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <div className="text-primary-700">{method.icon}</div>
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-4">{method.title}</h4>
                                <p className="text-gray-600 mb-6">{method.description}</p>
                                <div className="space-y-2">
                                    {method.benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-center text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-accent-500 mr-3" />
                                            <span>{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mb-20">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Proceso Terapéutico</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {processSteps.map((step, index) => (
                            <div
                                key={index}
                                className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                            >
                                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold">
                                    {step.step}
                                </div>
                                <div className="pt-8">
                                    <h4 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h4>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                                <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <ArrowRight className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-12 text-white text-center">
                    <div className="max-w-3xl mx-auto">
                        <div className="flex justify-center mb-8">
                            <Shield className="w-16 h-16 text-white" />
                        </div>
                        <h3 className="text-3xl font-bold mb-6">Confidencialidad y Ética Profesional</h3>
                        <p className="text-xl text-primary-100 mb-8">
                            Tu privacidad es sagrada. Todo lo que compartas en terapia está protegido por el
                            código de ética profesional y la ley de protección de datos. Trabajo bajo los
                            más altos estándares del Colegio Mexicano de Psicólogos.
                        </p>
                        <button
                            onClick={() => window.location.href = '#agenda'}
                            className="btn-secondary bg-white text-primary-700 hover:bg-gray-100 inline-flex items-center space-x-2 group"
                        >
                            <BookOpen className="w-5 h-5" />
                            <span>Agendar Sesión Informativa</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Approach;