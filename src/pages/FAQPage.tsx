import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

export default function FAQPage({ onNavigate }: FAQPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is hospital-at-home care safe?',
      answer: 'Yes, hospital-at-home care is extremely safe and backed by extensive research. Studies show that patients often have better outcomes at home compared to traditional hospital settings. Our programs include 24/7 monitoring, regular nurse visits, immediate access to physicians, and advanced technology to track your health continuously. We carefully screen patients to ensure home care is appropriate for their condition.'
    },
    {
      question: 'Which patients are eligible for hospital-at-home care?',
      answer: 'Hospital-at-home is suitable for patients who need acute medical care but don\'t require intensive ICU-level support. Common eligible conditions include: post-surgical recovery, pneumonia and respiratory infections, heart failure exacerbations, cellulitis and wound infections, COPD flare-ups, and certain chronic disease management. Our medical team evaluates each case individually to determine eligibility based on medical needs and home environment safety.'
    },
    {
      question: 'How often will nurses and doctors visit my home?',
      answer: 'Visit frequency depends on your individual care plan and medical needs. Typically, registered nurses visit daily (sometimes multiple times per day for acute cases), physicians conduct in-person visits 2-3 times per week, and physical therapists or other specialists visit as needed. Between visits, we monitor you remotely 24/7 using connected medical devices. Our care team is always available by phone or video call.'
    },
    {
      question: 'Who pays for hospital-at-home services? Is it covered by insurance?',
      answer: 'Many insurance plans, including Medicare and major private insurers, now cover hospital-at-home programs. Coverage varies by plan and location. We work with most major insurance providers and will verify your benefits before care begins. Our billing team helps navigate insurance authorization and can discuss payment options. In many cases, home care is more cost-effective than traditional hospitalization.'
    },
    {
      question: 'What medical equipment do I need at home?',
      answer: 'We provide all necessary medical equipment at no additional cost. This may include: vital sign monitoring devices (blood pressure cuff, pulse oximeter, thermometer), IV infusion equipment if needed, oxygen concentrator for respiratory support, hospital bed if mobility is limited, and connected devices for remote monitoring. Our team delivers, sets up, and trains you on all equipment before care begins.'
    },
    {
      question: 'How do you monitor my health remotely?',
      answer: 'We use FDA-approved wearable devices and connected medical equipment that automatically transmit your vital signs to our care team in real-time. We track blood pressure, heart rate, oxygen saturation, body temperature, and activity levels. If any reading falls outside your personalized safe range, our clinical team receives immediate alerts and can intervene quickly—calling you, adjusting treatment, or dispatching a nurse if needed.'
    },
    {
      question: 'What happens in a medical emergency?',
      answer: 'For emergencies, always call 911 first. Our care team is available 24/7 and works closely with local emergency services. We provide EMS with your complete medical history and current treatment plan to ensure seamless care. In most cases, our proactive monitoring and rapid response prevent emergencies. We have protocols for escalating care quickly if your condition worsens, including hospital transfer if necessary.'
    },
    {
      question: 'Can family members or caregivers be involved in my care?',
      answer: 'Absolutely! Family involvement is one of the key benefits of hospital-at-home care. We encourage family members and caregivers to participate in care planning, attend medical visits, and help with non-medical support like meals and companionship. We provide education and training so families feel confident supporting your recovery. However, family presence is not required—our team provides all necessary medical care.'
    },
    {
      question: 'What if I live alone? Can I still receive hospital-at-home care?',
      answer: 'Yes, living alone does not disqualify you from hospital-at-home care. Many of our patients live independently. We assess your ability to use monitoring equipment, follow care instructions, and access emergency services. For patients living alone, we may increase visit frequency and implement additional remote monitoring safeguards. We also help arrange support services if needed.'
    },
    {
      question: 'How long does hospital-at-home care typically last?',
      answer: 'Care duration varies widely based on your condition and recovery progress. Typical stays range from 5-10 days for acute conditions like infections, to several weeks for post-surgical recovery or chronic disease management. Some patients transition to ongoing home health support after the acute hospital-at-home phase. Your physician regularly evaluates your progress and adjusts the care plan accordingly.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'We currently provide hospital-at-home services nationwide in most metropolitan areas and surrounding regions. Service availability depends on your location and local healthcare partnerships. Contact us with your zip code and we\'ll confirm whether we serve your area. We\'re continually expanding to reach more communities.'
    },
    {
      question: 'How do I get started with hospital-at-home care?',
      answer: 'Getting started is simple: (1) Contact us by phone, website, or through a physician referral, (2) Complete a free initial assessment with our care coordinator, (3) Our medical team reviews your case and confirms eligibility, (4) We verify insurance and create your personalized care plan, (5) We schedule your first visit and deliver equipment. The entire process typically takes 24-48 hours for urgent cases, or can be scheduled in advance for planned procedures.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Everything you need to know about hospital-level care at home
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-teal-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 mb-6">
            Our care coordinators are here to help answer any questions you may have
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700"
            >
              Contact Us
            </button>
            <a
              href="tel:1-800-HOME-CARE"
              className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50"
            >
              Call 1-800-HOME-CARE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
