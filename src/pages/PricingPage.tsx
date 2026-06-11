import { Check, Shield, CreditCard, FileText } from 'lucide-react';

interface PricingPageProps {
  onNavigate: (page: string) => void;
}

export default function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Insurance & Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparent pricing and comprehensive insurance coverage options
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <Shield className="h-12 w-12 text-teal-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Medicare Coverage</h3>
            <p className="text-gray-600 mb-4">
              Medicare covers hospital-at-home services for eligible beneficiaries. We handle all authorization and billing.
            </p>
            <ul className="space-y-2">
              {['Part A hospital coverage', 'Part B physician services', 'Supplemental plans accepted'].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                  <Check className="h-5 w-5 text-teal-600 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-teal-600">
            <CreditCard className="h-12 w-12 text-teal-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Private Insurance</h3>
            <p className="text-gray-600 mb-4">
              We work with all major insurance providers including Blue Cross, Aetna, UnitedHealthcare, and more.
            </p>
            <ul className="space-y-2">
              {['Pre-authorization assistance', 'Direct insurance billing', 'Out-of-network options'].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                  <Check className="h-5 w-5 text-teal-600 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <FileText className="h-12 w-12 text-teal-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Self-Pay Options</h3>
            <p className="text-gray-600 mb-4">
              Flexible payment plans available for those without insurance coverage or choosing to self-pay.
            </p>
            <ul className="space-y-2">
              {['Transparent pricing', 'Payment plans available', 'Package care options'].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                  <Check className="h-5 w-5 text-teal-600 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-teal-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Questions About Coverage?
          </h2>
          <p className="text-gray-600 mb-6">
            Our billing specialists will verify your insurance and explain all costs upfront
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700"
          >
            Contact Billing Team
          </button>
        </div>
      </div>
    </div>
  );
}
