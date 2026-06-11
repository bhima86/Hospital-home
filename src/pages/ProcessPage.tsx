import { ClipboardCheck, UserPlus, Home, Activity, CheckCircle, Phone } from 'lucide-react';

interface ProcessPageProps {
  onNavigate: (page: string) => void;
}

export default function ProcessPage({ onNavigate }: ProcessPageProps) {
  const steps = [
    {
      icon: Phone,
      number: '01',
      title: 'Initial Contact & Assessment',
      description: 'Reach out to us via phone, our website, or through a referral from your doctor or hospital. Our care coordinators will conduct a comprehensive assessment to understand your medical needs, home environment, and care goals.',
      details: [
        'Free initial consultation',
        'Medical history review',
        'Home safety assessment',
        'Insurance verification',
        'Care plan discussion'
      ]
    },
    {
      icon: ClipboardCheck,
      number: '02',
      title: 'Eligibility & Care Planning',
      description: 'Our medical team reviews your case to ensure hospital at home is appropriate. We create a detailed, personalized care plan covering medications, monitoring, treatments, and goals.',
      details: [
        'Physician review and approval',
        'Personalized care plan development',
        'Equipment and supply coordination',
        'Family education and orientation',
        'Emergency protocol establishment'
      ]
    },
    {
      icon: UserPlus,
      number: '03',
      title: 'Team Assignment & Setup',
      description: 'We assemble your dedicated care team—including doctors, nurses, therapists, and caregivers—and deliver all necessary medical equipment to your home.',
      details: [
        'Care team introduction',
        'Medical equipment delivery and setup',
        'Remote monitoring device installation',
        'Medication delivery',
        'Technology training for patient and family'
      ]
    },
    {
      icon: Home,
      number: '04',
      title: 'In-Home Care Delivery',
      description: 'Your care team provides regular in-person visits, continuous remote monitoring, and 24/7 availability. Daily check-ins, treatments, therapy sessions, and telemedicine visits keep you on track.',
      details: [
        'Daily nursing visits',
        'Continuous vital sign monitoring',
        'Medication administration',
        'Physical therapy sessions',
        'Telemedicine physician consultations',
        '24/7 emergency support'
      ]
    },
    {
      icon: Activity,
      number: '05',
      title: 'Ongoing Monitoring & Adjustment',
      description: 'We continuously track your progress using wearable devices and regular assessments. Your care plan is adjusted as needed based on your recovery and changing needs.',
      details: [
        'Real-time vital signs tracking',
        'Weekly care team reviews',
        'Care plan adjustments',
        'Family updates and consultations',
        'Coordination with primary care physician'
      ]
    },
    {
      icon: CheckCircle,
      number: '06',
      title: 'Recovery & Follow-Up',
      description: 'As you recover and meet your care goals, we gradually transition you back to independent living or routine outpatient care, with follow-up support to ensure continued success.',
      details: [
        'Discharge planning',
        'Transition to outpatient care',
        'Follow-up appointments',
        'Continued monitoring if needed',
        'Care summary for your doctor'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How Hospital at Home Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our streamlined process ensures you receive seamless, high-quality care from the moment
            you contact us through your complete recovery.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-teal-200"></div>

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-1/2 ${isEven ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                      <div className="flex items-start mb-4">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center">
                            <Icon className="h-8 w-8 text-teal-600" />
                          </div>
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="text-sm font-semibold text-teal-600 mb-1">STEP {step.number}</div>
                          <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-6 leading-relaxed">{step.description}</p>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-3 text-sm">What's Included:</h4>
                        <ul className="space-y-2">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-600">
                              <span className="inline-block w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-teal-600 rounded-full items-center justify-center z-10 shadow-lg">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>

                  <div className="hidden lg:block lg:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Advanced Remote Monitoring Technology
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our state-of-the-art monitoring system uses wearable devices and connected medical equipment
                to track your vital signs 24/7. If any readings fall outside your safe range, our care team
                receives immediate alerts and can intervene quickly.
              </p>
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Blood Pressure & Heart Rate</p>
                    <p className="text-sm text-gray-600">Continuous cardiovascular monitoring</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Oxygen Saturation</p>
                    <p className="text-sm text-gray-600">Real-time respiratory tracking</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Temperature & Activity</p>
                    <p className="text-sm text-gray-600">Full health picture monitoring</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('technology')}
                className="mt-6 bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
              >
                Learn More About Our Technology
              </button>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Remote monitoring technology"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team is available 24/7 to answer your questions and begin your journey to better care at home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Schedule Free Consultation
            </button>
            <a
              href="tel:1-800-HOME-CARE"
              className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-50 transition-all"
            >
              Call 1-800-HOME-CARE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
