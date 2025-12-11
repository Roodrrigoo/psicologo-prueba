import { X, Calendar, Clock, Video, MapPin } from 'lucide-react';
import { useState } from 'react';

interface AppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AppointmentModal = ({ isOpen, onClose }: AppointmentModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: '',
        modality: 'presencial',
        reason: ''
    });

    const timeSlots = [
        '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
        '15:00', '16:00', '17:00', '18:00', '19:00'
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica real de envío
        console.log('Datos de cita:', formData);
        alert('¡Consulta agendada! Te contactaremos para confirmar.');
        onClose();
        setFormData({
            name: '',
            email: '',
            phone: '',
            preferredDate: '',
            preferredTime: '',
            modality: 'presencial',
            reason: ''
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-up">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-2xl z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg">
                                <Calendar className="w-6 h-6 text-primary-600" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">Agendar Consulta</h3>
                                <p className="text-gray-600">Primera consulta gratuita de 30 minutos</p>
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Información Personal */}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Información Personal</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nombre completo *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    placeholder="Tu nombre"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Teléfono *
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    placeholder="55 1234 5678"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    placeholder="tu@email.com"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Preferencias de Cita */}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Preferencias de Cita</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Calendar className="w-4 h-4 inline mr-2" />
                                    Fecha preferida *
                                </label>
                                <input
                                    type="date"
                                    name="preferredDate"
                                    value={formData.preferredDate}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Clock className="w-4 h-4 inline mr-2" />
                                    Hora preferida *
                                </label>
                                <select
                                    name="preferredTime"
                                    value={formData.preferredTime}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                >
                                    <option value="">Selecciona una hora</option>
                                    {timeSlots.map((time) => (
                                        <option key={time} value={time}>{time} hrs</option>
                                    ))}
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Modalidad *
                                </label>
                                <div className="flex space-x-4">
                                    <label className="flex-1">
                                        <input
                                            type="radio"
                                            name="modality"
                                            value="presencial"
                                            checked={formData.modality === 'presencial'}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        <div className={`p-4 border rounded-lg cursor-pointer transition-all ${formData.modality === 'presencial' ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'}`}>
                                            <div className="flex items-center space-x-3">
                                                <MapPin className="w-5 h-5" />
                                                <div>
                                                    <div className="font-medium">Presencial</div>
                                                    <div className="text-sm text-gray-600">Colonia Roma Norte, CDMX</div>
                                                </div>
                                            </div>
                                        </div>
                                    </label>
                                    <label className="flex-1">
                                        <input
                                            type="radio"
                                            name="modality"
                                            value="online"
                                            checked={formData.modality === 'online'}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        <div className={`p-4 border rounded-lg cursor-pointer transition-all ${formData.modality === 'online' ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'}`}>
                                            <div className="flex items-center space-x-3">
                                                <Video className="w-5 h-5" />
                                                <div>
                                                    <div className="font-medium">Online</div>
                                                    <div className="text-sm text-gray-600">Videollamada privada</div>
                                                </div>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Razón de consulta */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            ¿En qué te puedo ayudar? *
                        </label>
                        <textarea
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            required
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Cuéntame brevemente sobre lo que te gustaría trabajar en terapia..."
                        />
                    </div>

                    {/* Notas importantes */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h5 className="font-semibold text-blue-800 mb-2">Información importante</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• La primera consulta es gratuita y tiene una duración de 30 minutos</li>
                            <li>• Te contactaré para confirmar la cita en menos de 24 horas</li>
                            <li>• Puedes cancelar o reagendar sin costo hasta 24 horas antes</li>
                            <li>• Tu información personal está protegida por confidencialidad profesional</li>
                        </ul>
                    </div>

                    {/* Botones */}
                    <div className="flex space-x-4 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 btn-primary"
                        >
                            Agendar Consulta Gratuita
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AppointmentModal;