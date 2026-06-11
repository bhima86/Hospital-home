import { Activity, Wifi, Shield, Bell, Smartphone, Monitor } from 'lucide-react';

interface TechnologyPageProps {
  onNavigate: (page: string) => void;
}

export default function TechnologyPage({ onNavigate }: TechnologyPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Advanced Remote Monitoring Technology
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our state-of-the-art monitoring system ensures your safety with 24/7 vital sign tracking and instant alerts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Activity, title: 'Continuous Monitoring', desc: 'Track vital signs in real-time' },
            { icon: Bell, title: 'Instant Alerts', desc: 'Immediate notification of concerns' },
            { icon: Shield, title: 'Secure & Private', desc: 'HIPAA-compliant data protection' }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-teal-600 to-blue-700 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Experience the Future of Healthcare</h2>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
