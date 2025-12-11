import { Calendar, Clock, Users, Video, MapPin, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface TimeSlot {
    time: string;
    type: 'Presencial' | 'Online';
    available: boolean;
}

interface ScheduleData {
    [key: string]: TimeSlot[];
}

const Schedule = () => {
    const [selectedDay, setSelectedDay] = useState<string>('Lunes');

    const scheduleData: ScheduleData = {
        'Lunes': [
            { time: '09:00 - 10:00', type: 'Presencial', available: true },
            { time: '11:00 - 12:00', type: 'Online', available: true },
            { time: '13:00 - 14:00', type: 'Presencial', available: false },
            { time: '16:00 - 17:00', type: 'Online', available: true },
            { time: '18:00 - 19:00', type: 'Presencial', available: true },
        ],
        'Martes': [
            { time: '10:00 - 11:00', type: 'Online', available: true },
            { time: '12:00 - 13:00', type: 'Presencial', available: true },
            { time: '14:00 - 15:00', type: 'Presencial', available: true },
            { time: '17:00 - 18:00', type: 'Online', available: true },
            { time: '19:00 - 20:00', type: 'Presencial', available: false },
        ],
        'Miércoles': [
            { time: '09:00 - 10:00', type: 'Presencial', available: true },
            { time: '11:00 - 12:00', type: 'Online', available: true },
            { time: '14:00 - 15:00', type: 'Presencial', available: true },
            { time: '16:00 - 17:00', type: 'Online', available: false },
            { time: '18:00 - 19:00', type: 'Presencial', available: true },
        ],
        'Jueves': [
            { time: '10:00 - 11:00', type: 'Online', available: true },
            { time: '12:00 - 13:00', type: 'Presencial', available: true },
            { time: '15:00 - 16:00', type: 'Presencial', available: true },
            { time: '17:00 - 18:00', type: 'Online', available: true },
            { time: '19:00 - 20:00', type: 'Presencial', available: true },
        ],
        'Viernes': [
            { time: '09:00 - 10:00', type: 'Presencial', available: true },
            { time: '11:00 - 12:00', type: 'Online', available: false },
            { time: '13:00 - 14:00', type: 'Presencial', available: true },
            { time: '15:00 - 16:00', type: 'Online', available: true },
            { time: '17:00 - 18:00', type: 'Presencial', available: true },
        ],
        'Sábado': [
            { time: '10:00 - 11:00', type: 'Presencial', available: true },
            { time: '11:00 - 12:00', type: 'Online', available: true },
            { time: '12:00 - 13:00', type: 'Presencial', available: false },
            { time: '13:00 - 14:00', type: 'Online', available: true },
        ],
    };

    const days: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId.replace('#', ''));
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const handleReservarClick = () => {
        scrollToSection('contacto');
    };

    const handleAgendarInicialClick = () => {
        scrollToSection('contacto');
    };

    const availableSlots = scheduleData[selectedDay]?.filter((slot: TimeSlot) => slot.available) || [];

    return (
        <section id="agenda" className="section-padding bg-gradient-to-b from-white to-gray-50">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full font-medium mb-4 animate-pulse-slow">
            Agenda Tu Cita
          </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Horarios{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
              Disponibles
            </span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Selecciona un día y horario disponible para tu consulta. Sesiones presenciales en CDMX u online.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Horarios */}
                    <div className="lg:col-span-2 animate-slide-in-left">
                        <div className="bg-white rounded-3xl shadow-xl p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-3">
                                    <Calendar className="w-8 h-8 text-primary-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Horarios Disponibles</h3>
                                </div>
                                <div className="flex items-center space-x-2 text-accent-600">
                                    <CheckCircle className="w-5 h-5" />
                                    <span className="font-medium">{availableSlots.length} horarios libres</span>
                                </div>
                            </div>

                            {/* Días de la semana */}
                            <div className="flex flex-wrap gap-3 mb-10">
                                {days.map((day: string) => (
                                    <button
                                        key={day}
                                        onClick={() => setSelectedDay(day)}
                                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                                            selectedDay === day
                                                ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg transform scale-105'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                                        }`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>

                            {/* Horarios del día seleccionado */}
                            <div className="grid md:grid-cols-2 gap-6">
                                {scheduleData[selectedDay]?.map((slot: TimeSlot, index: number) => (
                                    <div
                                        key={index}
                                        className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                                            slot.available
                                                ? 'border-primary-200 bg-gradient-to-r from-primary-50 to-secondary-50 hover:border-primary-400 hover:shadow-lg'
                                                : 'border-gray-200 bg-gray-50 opacity-60'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center space-x-2">
                                                <Clock className={`w-5 h-5 ${slot.available ? 'text-primary-600' : 'text-gray-400'}`} />
                                                <span className={`font-bold text-lg ${slot.available ? 'text-gray-900' : 'text-gray-500'}`}>
                          {slot.time}
                        </span>
                                            </div>
                                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                slot.type === 'Presencial'
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : 'bg-purple-100 text-purple-700'
                                            }`}>
                                                {slot.type === 'Presencial' ? (
                                                    <div className="flex items-center space-x-1">
                                                        <MapPin className="w-4 h-4" />
                                                        <span>Presencial</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center space-x-1">
                                                        <Video className="w-4 h-4" />
                                                        <span>Online</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="text-gray-600">
                                                Duración: 50 minutos
                                            </div>
                                            {slot.available ? (
                                                <button
                                                    onClick={handleReservarClick}
                                                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-medium hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 hover:scale-105"
                                                >
                                                    Reservar
                                                </button>
                                            ) : (
                                                <span className="px-4 py-2 bg-gray-200 text-gray-500 rounded-lg font-medium">
                          Ocupado
                        </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Información de la cita */}
                    <div className="animate-slide-in-right">
                        <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 text-white">
                            <div className="mb-10">
                                <h3 className="text-2xl font-bold mb-6">Información Importante</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <Users className="w-6 h-6 text-primary-200 mt-1" />
                                        <div>
                                            <h4 className="font-bold mb-1">Primera Sesión</h4>
                                            <p className="text-primary-100 text-sm">
                                                Duración: 60 minutos • Evaluación inicial gratuita
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <Clock className="w-6 h-6 text-primary-200 mt-1" />
                                        <div>
                                            <h4 className="font-bold mb-1">Duración</h4>
                                            <p className="text-primary-100 text-sm">
                                                Sesiones regulares: 50 minutos • Frecuencia semanal recomendada
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <Video className="w-6 h-6 text-primary-200 mt-1" />
                                        <div>
                                            <h4 className="font-bold mb-1">Modalidades</h4>
                                            <p className="text-primary-100 text-sm">
                                                Presencial en Colonia Roma • Online por videollamada
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <h4 className="font-bold mb-4 text-lg">¿Primera vez en terapia?</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-accent-300" />
                                        <span className="text-primary-100">Confidencialidad 100% garantizada</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-accent-300" />
                                        <span className="text-primary-100">Sin compromisos a largo plazo</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-accent-300" />
                                        <span className="text-primary-100">Puedes cancelar con 24h de anticipación</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-accent-300" />
                                        <span className="text-primary-100">Facturación disponible</span>
                                    </li>
                                </ul>
                            </div>

                            <button
                                onClick={handleAgendarInicialClick}
                                className="mt-8 w-full bg-white text-primary-700 font-bold py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                            >
                                <Calendar className="w-5 h-5" />
                                <span>Agendar Consulta Inicial</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Schedule;