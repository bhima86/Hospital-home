import { useState } from 'react';
import { Menu, X, Phone, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Services', page: 'services' },
    { name: 'How It Works', page: 'process' },
    { name: 'Our Team', page: 'team' },
    { name: 'Technology', page: 'technology' },
    { name: 'Resources', page: 'blog' },
    { name: 'FAQ', page: 'faq' },
    { name: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="ml-2 text-xl font-semibold text-gray-900">Hospital at Home</span>
            </div>
          </div>

          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === link.page
                    ? 'text-teal-600'
                    : 'text-gray-700 hover:text-teal-600'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:1-800-HOME-CARE" className="flex items-center text-sm text-gray-700 hover:text-teal-600">
              <Phone className="h-4 w-4 mr-1" />
              1-800-HOME-CARE
            </a>
            {user ? (
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleNavClick('portal')}
                  className="flex items-center text-sm text-gray-700 hover:text-teal-600"
                >
                  <User className="h-4 w-4 mr-1" />
                  Portal
                </button>
                <button
                  onClick={() => signOut()}
                  className="text-sm text-gray-700 hover:text-teal-600"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
              >
                Patient Login
              </button>
            )}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-teal-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`block w-full text-left px-3 py-2 text-base font-medium rounded-lg ${
                  currentPage === link.page
                    ? 'bg-teal-50 text-teal-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t">
              <a
                href="tel:1-800-HOME-CARE"
                className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <Phone className="h-5 w-5 mr-2" />
                1-800-HOME-CARE
              </a>
              {user ? (
                <>
                  <button
                    onClick={() => handleNavClick('portal')}
                    className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <User className="h-5 w-5 mr-2" />
                    Portal
                  </button>
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="w-full mt-2 bg-teal-600 text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-teal-700"
                >
                  Patient Login
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
