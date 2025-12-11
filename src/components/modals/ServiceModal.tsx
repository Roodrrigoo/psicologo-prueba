import { X, CheckCircle, Clock, Users, Target, Brain, ArrowRight } from 'lucide-react';
import { serviceIcons } from '../../constants/services.ts';

interface ServiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: {
        title: string;
        description: string;
        icon: string; // Changed from React.ReactNode to string
        features: string[];
        color: string;
        details: {
            duration: string;
            frequency: string;
            format: string;
            price: string;
            priceNote: string;
            benefits: string[];
            approach: string;
            recommendedFor: string[];
        };
    } | null;
    onAppointmentClick: () => void;
}

const ServiceModal = ({ isOpen, onClose, service, onAppointmentClick }: ServiceModalProps) => {
    if (!isOpen || !service) return null;

    // Get the icon component
    const IconComponent = serviceIcons[service.icon as keyof typeof serviceIcons] || Brain;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-up">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-2xl z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-r ${service.color}`}>
                                <IconComponent className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                                <p className="text-gray-600">Servicio especializado de psicología</p>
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
                    {/* Descripción */}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Descripción del Servicio</h4>
                        <p className="text-gray-700 leading-relaxed">{service.description}</p>
                    </div>

                    {/* Características */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6">
                            <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
                                <Clock className="w-5 h-5 mr-2 text-primary-600" />
                                Detalles de la Terapia
                            </h5>
                            <ul className="space-y-3">
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="w-5 h-5 text-accent-600 mr-2" />
                                    <span className="font-medium">Duración:</span> {service.details.duration}
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="w-5 h-5 text-accent-600 mr-2" />
                                    <span className="font-medium">Frecuencia:</span> {service.details.frequency}
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="w-5 h-5 text-accent-600 mr-2" />
                                    <span className="font-medium">Formato:</span> {service.details.format}
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="w-5 h-5 text-accent-600 mr-2" />
                                    <span className="font-medium">Inversión:</span> {service.details.price}
                                </li>
                                <li className="text-sm text-gray-600 mt-2 italic">{service.details.priceNote}</li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-accent-50 to-primary-50 rounded-xl p-6">
                            <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
                                <Target className="w-5 h-5 mr-2 text-accent-600" />
                                Enfoque Terapéutico
                            </h5>
                            <p className="text-gray-700 mb-4">{service.details.approach}</p>
                            <div className="flex items-center space-x-2">
                                <Brain className="w-5 h-5 text-primary-600" />
                                <span className="text-sm text-gray-600">Método basado en evidencia científica</span>
                            </div>
                        </div>
                    </div>

                    {/* Beneficios */}
                    <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Users className="w-5 h-5 mr-2 text-secondary-600" />
                            Beneficios Principales
                        </h5>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {service.details.benefits.map((benefit, index) => (
                                <div key={index} className="flex items-start space-x-3 p-4 bg-white border border-gray-100 rounded-lg hover:border-primary-200 transition-colors">
                                    <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mt-2"></div>
                                    <span className="text-gray-700">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recomendado para */}
                    <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-4">Recomendado para</h5>
                        <div className="flex flex-wrap gap-2">
                            {service.details.recommendedFor.map((item, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Características del servicio */}
                    <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-4">Características Incluidas</h5>
                        <ul className="space-y-2">
                            {service.features.map((feature, index) => (
                                <li key={index} className="flex items-center text-gray-700">
                                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CTA */}
                    <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 text-center">
                        <h5 className="text-xl font-bold text-gray-900 mb-4">¿Listo para comenzar?</h5>
                        <p className="text-gray-700 mb-6">
                            La primera consulta es gratuita. Agenda tu cita para conocer cómo puedo ayudarte.
                        </p>
                        <button
                            onClick={() => {
                                onClose();
                                onAppointmentClick();
                            }}
                            className="btn-primary group"
                        >
                            <span>Agendar Consulta Gratuita</span>
                            <ArrowRight className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceModal;