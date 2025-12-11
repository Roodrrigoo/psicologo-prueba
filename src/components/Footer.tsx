import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Sobre Mí', href: '#sobre-mi' },
        { label: 'Enfoque Terapéutico', href: '#enfoque' },
        { label: 'Testimonios', href: '#testimonios' },
        { label: 'Contacto', href: '#contacto' },
    ];

    return (
        <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
            <div className="container-custom">
                <nav className="flex items-center justify-between px-4 py-4 lg:px-8">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">RP</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Psic. Rubén Pedro</h1>
                            <p className="text-sm text-primary-600 font-medium">Maldonado Sánchez</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center space-x-4">
                        <a
                            href="tel:+525512345678"
                            className="flex items-center space-x-2 text-primary-700 hover:text-primary-800"
                        >
                            <Phone size={18} />
                            <span>55 1234 5678</span>
                        </a>
                        <button className="btn-primary flex items-center space-x-2">
                            <Calendar size={18} />
                            <span>Agendar Cita</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-700"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden px-4 pb-6 animate-slide-up">
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="text-gray-700 hover:text-primary-600 py-2 font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="pt-4 border-t space-y-3">
                                <a
                                    href="tel:+525512345678"
                                    className="flex items-center space-x-2 text-primary-700"
                                >
                                    <Phone size={18} />
                                    <span>55 1234 5678</span>
                                </a>
                                <button className="btn-primary w-full flex items-center justify-center space-x-2">
                                    <Calendar size={18} />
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