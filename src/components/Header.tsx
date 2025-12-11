import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import logo from '../assets/logo.png';

interface HeaderProps {
    onAppointmentClick?: () => void; // Hacerlo opcional
}

const Header = ({ onAppointmentClick }: HeaderProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    const navItems = [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Sobre Mí', href: '#sobre-mi' },
        { label: 'Enfoque', href: '#enfoque' },
        { label: 'Agenda', href: '#agenda' },
        { label: 'Testimonios', href: '#testimonios' },
        { label: 'Contacto', href: '#contacto' },
    ];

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
            setIsMenuOpen(false);
        }
    };

    const handleAgendarClick = () => {
        if (onAppointmentClick) {
            onAppointmentClick();
        } else {
            scrollToSection('agenda');
        }
    };

    return (
        <header className="fixed w-full bg-white/95 backdrop-blur-lg z-50 shadow-lg border-b border-gray-100 animate-fade-in-down">
            <div className="container-custom">
                <nav className="flex items-center justify-between px-4 py-4 lg:px-8">
                    {/* Logo */}
                    <a
                        href="#inicio"
                        className="flex items-center space-x-3 group"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection('inicio');
                        }}
                    >
                        <div className="relative">
                            <img
                                src={logo}
                                alt="Logo Rubén Pedro Psicólogo"
                                className="w-12 h-12 rounded-full border-2 border-primary-500 p-1 group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full -z-10 opacity-0 group-hover:opacity-70 blur-sm transition-opacity duration-300"></div>
                        </div>
                        <div className="text-left">
                            <h1 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                                RubénPedro<span className="text-primary-600">-Psicólogo</span>
                            </h1>
                            <p className="text-sm text-gray-600">Tu camino al bienestar emocional</p>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => scrollToSection(item.href)}
                                className="relative px-4 py-2 text-gray-700 font-medium rounded-lg transition-all duration-300 group/nav"
                                onMouseEnter={() => setHoveredItem(item.label)}
                                onMouseLeave={() => setHoveredItem(null)}
                            >
                                <span className="relative z-10">{item.label}</span>
                                {hoveredItem === item.label && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg animate-scale-up"></div>
                                )}
                                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 group-hover/nav:w-full group-hover/nav:left-0 transition-all duration-300"></div>
                            </button>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <a
                            href="tel:+525512345678"
                            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 rounded-lg font-medium hover:from-primary-100 hover:to-secondary-100 transition-all duration-300 hover:scale-105 group"
                        >
                            <Phone size={18} className="group-hover:animate-wiggle" />
                            <span>55 1234 5678</span>
                        </a>
                        <button
                            onClick={handleAgendarClick}
                            className="btn-primary flex items-center space-x-2 group/btn animate-pulse-glow"
                        >
                            <Calendar size={18} className="group-hover/btn:animate-bounce-slow" />
                            <span>Agendar Cita</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} className="animate-rotate-slow" /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden px-4 pb-6 animate-slide-up">
                        <div className="bg-gradient-to-b from-white to-primary-50 rounded-2xl p-6 shadow-xl">
                            {navItems.map((item, index) => (
                                <button
                                    key={item.label}
                                    onClick={() => scrollToSection(item.href)}
                                    className="flex items-center py-3 text-gray-700 font-medium hover:text-primary-600 transition-colors group/mobile w-full text-left"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mr-3 opacity-0 group-hover/mobile:opacity-100 transition-opacity"></div>
                                    {item.label}
                                </button>
                            ))}
                            <div className="pt-6 mt-6 border-t border-gray-200 space-y-4">
                                <a
                                    href="tel:+525512345678"
                                    className="flex items-center justify-center space-x-2 text-primary-700 font-medium p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors"
                                >
                                    <Phone size={18} />
                                    <span>55 1234 5678</span>
                                </a>
                                <button
                                    onClick={handleAgendarClick}
                                    className="btn-primary w-full flex items-center justify-center space-x-2 group/btn"
                                >
                                    <Calendar size={18} className="group-hover/btn:animate-bounce-slow" />
                                    <span>Agendar Cita</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;