import { Heart, Shield, Clock, Users, ArrowRight, Star, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

interface Testimonial {
  id: string;
  patient_name: string;
  rating: number;
  testimonial: string;
  service_type: string;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .limit(3);
    if (data) setTestimonials(data);
  };

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-teal-50 via-white to-blue-50 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Shield className="h-4 w-4 mr-2" />
                Trusted Hospital-Level Care at Home
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Hospital-level care, delivered to your home
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Recover faster and more comfortably with professional medical care in the place you love most. Our expert team brings hospital-quality treatment directly to you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button
                  onClick={() => onNavigate('process')}
                  className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-50 transition-all"
                >
                  How It Works
                </button>
              </div>
              <div className="mt-8 flex items-center space-x-8">
                <div>
                  <p className="text-3xl font-bold text-teal-600">10,000+</p>
                  <p className="text-sm text-gray-600">Patients Treated</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-teal-600">98%</p>
                  <p className="text-sm text-gray-600">Satisfaction Rate</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-teal-600">24/7</p>
                  <p className="text-sm text-gray-600">Care Available</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/7551659/pexels-photo-7551659.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Professional nurse providing care at home"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-teal-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-semibold text-gray-900">Real-time Monitoring</p>
                      <p className="text-xs text-gray-600 mt-1">Your vitals tracked 24/7 by our care team</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Hospital at Home?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of advanced medical care and home comfort
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Care</h3>
              <p className="text-gray-600">
                One-on-one attention from dedicated healthcare professionals tailored to your needs
              </p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Safety First</h3>
              <p className="text-gray-600">
                Reduced infection risk and hospital-acquired complications in familiar surroundings
              </p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Faster Recovery</h3>
              <p className="text-gray-600">
                Studies show patients recover better at home with family support and better sleep
              </p>
            </div>
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600">
                Board-certified doctors, skilled nurses, and specialized therapists at your service
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Comprehensive Services for Every Need
              </h2>
              <p className="text-lg text-teal-50 mb-8">
                From post-surgery recovery to chronic disease management, we provide complete medical care at home
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">24/7 Nursing Care</p>
                    <p className="text-teal-50 text-sm">Round-the-clock professional nursing support</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Remote Vital Monitoring</p>
                    <p className="text-teal-50 text-sm">Advanced technology tracks your health in real-time</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Telemedicine Consultations</p>
                    <p className="text-teal-50 text-sm">Video visits with doctors from anywhere</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">IV Therapy & Medication</p>
                    <p className="text-teal-50 text-sm">Hospital-level treatments delivered at home</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('services')}
                className="mt-8 bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all inline-flex items-center"
              >
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Healthcare professional monitoring patient vitals"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What Our Patients Say
              </h2>
              <p className="text-lg text-gray-600">
                Real stories from families we've cared for
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.testimonial}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.patient_name}</p>
                    <p className="text-sm text-gray-500">{testimonial.service_type}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button
                onClick={() => onNavigate('testimonials')}
                className="text-teal-600 font-semibold hover:text-teal-700 inline-flex items-center"
              >
                Read More Success Stories
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience Care at Home?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Our team is standing by to answer your questions and help you get started with personalized home healthcare
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-teal-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Schedule a Free Consultation
            </button>
            <a
              href="tel:1-800-HOME-CARE"
              className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-teal-50 transition-all"
            >
              Call 1-800-HOME-CARE
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
