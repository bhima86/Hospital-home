import { Heart, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="ml-2 text-xl font-semibold text-white">Hospital at Home</span>
            </div>
            <p className="text-sm text-gray-400">
              Providing hospital-level care in the comfort of your home with compassion and excellence.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('services')} className="text-sm hover:text-teal-400 transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('process')} className="text-sm hover:text-teal-400 transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('team')} className="text-sm hover:text-teal-400 transition-colors">
                  Our Team
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="text-sm hover:text-teal-400 transition-colors">
                  Insurance & Pricing
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('blog')} className="text-sm hover:text-teal-400 transition-colors">
                  Blog & Articles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="text-sm hover:text-teal-400 transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portal')} className="text-sm hover:text-teal-400 transition-colors">
                  Patient Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="text-sm hover:text-teal-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">24/7 Helpline</p>
                  <a href="tel:1-800-HOME-CARE" className="text-sm hover:text-teal-400">
                    1-800-HOME-CARE
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Email</p>
                  <a href="mailto:care@hospitalathome.com" className="text-sm hover:text-teal-400">
                    care@hospitalathome.com
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm">Serving nationwide</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Hospital at Home. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={() => onNavigate('privacy')} className="text-sm text-gray-400 hover:text-teal-400">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('terms')} className="text-sm text-gray-400 hover:text-teal-400">
              Terms of Service
            </button>
            <button onClick={() => onNavigate('hipaa')} className="text-sm text-gray-400 hover:text-teal-400">
              HIPAA Compliance
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center">
            Made with <Heart className="h-3 w-3 mx-1 text-red-500" /> for better healthcare at home
          </p>
        </div>
      </div>
    </footer>
  );
}
