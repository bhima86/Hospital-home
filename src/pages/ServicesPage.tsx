import { Droplet, Heart, Stethoscope, Video, Pill, Activity, UserCheck, Syringe } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: UserCheck,
      title: '24/7 Nursing Care',
      description: 'Professional registered nurses provide round-the-clock care, monitoring your condition, administering medications, and responding to any medical needs that arise.',
      benefits: [
        'Continuous health monitoring',
        'Medication administration',
        'Wound care and dressing changes',
        'Catheter and feeding tube management'
      ],
      color: 'teal'
    },
    {
      icon: Droplet,
      title: 'IV Therapy',
      description: 'Receive intravenous medications, fluids, and nutrition therapy at home with the same safety and efficacy as in a hospital setting.',
      benefits: [
        'Antibiotic infusions for infections',
        'Hydration therapy',
        'Pain management',
        'Chemotherapy administration'
      ],
      color: 'blue'
    },
    {
      icon: Activity,
      title: 'Remote Monitoring',
      description: 'Advanced wearable devices and connected medical equipment track your vital signs continuously, alerting our care team to any concerning changes.',
      benefits: [
        'Real-time vital sign tracking',
        'Blood pressure and heart rate monitoring',
        'Oxygen saturation measurement',
        'Automatic alerts for abnormal readings'
      ],
      color: 'green'
    },
    {
      icon: Heart,
      title: 'Physical Therapy',
      description: 'Our licensed physical therapists help you regain strength, mobility, and independence through personalized rehabilitation programs at home.',
      benefits: [
        'Post-surgery rehabilitation',
        'Strength and balance training',
        'Pain management techniques',
        'Fall prevention strategies'
      ],
      color: 'purple'
    },
    {
      icon: Video,
      title: 'Telemedicine Consultations',
      description: 'Connect with our doctors via secure video calls for follow-ups, prescription renewals, and medical guidance without leaving your home.',
      benefits: [
        'Video visits with board-certified physicians',
        'Prescription management',
        'Care plan adjustments',
        'Specialist consultations'
      ],
      color: 'orange'
    },
    {
      icon: Stethoscope,
      title: 'Wound Care',
      description: 'Specialized treatment for surgical wounds, pressure ulcers, diabetic ulcers, and other complex wounds requiring professional attention.',
      benefits: [
        'Advanced wound assessment',
        'Specialized dressing applications',
        'Infection prevention',
        'Healing progress monitoring'
      ],
      color: 'red'
    },
    {
      icon: Pill,
      title: 'Medication Management',
      description: 'Our pharmacists and nurses ensure you take the right medications at the right times, manage side effects, and coordinate with your pharmacy.',
      benefits: [
        'Medication schedule optimization',
        'Drug interaction monitoring',
        'Refill coordination',
        'Patient and family education'
      ],
      color: 'indigo'
    },
    {
      icon: Syringe,
      title: 'Home-Based Diagnostics',
      description: 'Many laboratory tests and diagnostic procedures can be performed at home, eliminating the need for hospital visits.',
      benefits: [
        'Blood draws and lab tests',
        'EKG monitoring',
        'Portable X-rays',
        'Rapid test results'
      ],
      color: 'pink'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; hover: string } } = {
      teal: { bg: 'bg-teal-100', text: 'text-teal-600', hover: 'hover:bg-teal-50' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', hover: 'hover:bg-blue-50' },
      green: { bg: 'bg-green-100', text: 'text-green-600', hover: 'hover:bg-green-50' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', hover: 'hover:bg-purple-50' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', hover: 'hover:bg-orange-50' },
      red: { bg: 'bg-red-100', text: 'text-red-600', hover: 'hover:bg-red-50' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', hover: 'hover:bg-indigo-50' },
      pink: { bg: 'bg-pink-100', text: 'text-pink-600', hover: 'hover:bg-pink-50' }
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Home Healthcare Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From post-surgical recovery to chronic disease management, we provide hospital-level medical care
            tailored to your unique needs—all in the comfort of your home.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colors = getColorClasses(service.color);
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-8 border border-gray-100"
              >
                <div className={`w-16 h-16 ${colors.bg} rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 ${colors.text}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">What to Expect:</h4>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-gray-600">
                        <span className={`inline-block w-1.5 h-1.5 ${colors.bg} rounded-full mt-2 mr-3 flex-shrink-0`}></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-teal-600 to-blue-700 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-teal-50 mb-8 max-w-2xl mx-auto">
            Our care coordinators will assess your needs and create a personalized care plan that's right for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white text-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Schedule Free Consultation
            </button>
            <a
              href="tel:1-800-HOME-CARE"
              className="bg-teal-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-400 transition-all border-2 border-white"
            >
              Call 1-800-HOME-CARE
            </a>
          </div>
        </div>

        <div className="mt-16 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Who Benefits from Hospital at Home?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Post-Surgical Patients</h3>
              <p className="text-gray-600 text-sm">
                Recover from surgery in the comfort of home with professional monitoring and care.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Chronic Disease Management</h3>
              <p className="text-gray-600 text-sm">
                Manage conditions like COPD, heart failure, and diabetes with ongoing support.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Senior Citizens</h3>
              <p className="text-gray-600 text-sm">
                Aging in place with dignity while receiving comprehensive medical care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
