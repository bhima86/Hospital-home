import { useEffect, useState } from 'react';
import { Award, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TeamPageProps {
  onNavigate: (page: string) => void;
}

interface TeamMember {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  bio: string;
  image_url: string;
  role_type: string;
  years_experience: number;
}

export default function TeamPage({ onNavigate }: TeamPageProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    const { data } = await supabase
      .from('care_team')
      .select('*')
      .eq('is_active', true)
      .order('role_type');
    if (data) setTeamMembers(data);
    setLoading(false);
  };

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      doctor: 'bg-blue-100 text-blue-700',
      nurse: 'bg-teal-100 text-teal-700',
      physiotherapist: 'bg-green-100 text-green-700',
      caregiver: 'bg-purple-100 text-purple-700'
    };
    return colors[role] || 'bg-gray-100 text-gray-700';
  };

  const getRoleLabel = (role: string) => {
    const labels: { [key: string]: string } = {
      doctor: 'Physician',
      nurse: 'Registered Nurse',
      physiotherapist: 'Physical Therapist',
      caregiver: 'Care Specialist'
    };
    return labels[role] || role;
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading our team...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Expert Care Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our dedicated healthcare professionals bring decades of combined experience in hospital medicine,
            home care, and patient-centered treatment. Every team member is committed to delivering
            compassionate, excellent care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
              <div className="md:flex">
                <div className="md:flex-shrink-0">
                  <img
                    src={member.image_url}
                    alt={member.name}
                    className="h-64 w-full md:w-64 object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(member.role_type)}`}>
                      {getRoleLabel(member.role_type)}
                    </span>
                    <div className="flex items-center text-sm text-gray-600">
                      <Award className="h-4 w-4 mr-1" />
                      {member.years_experience} years
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-teal-600 font-semibold mb-2">{member.qualification}</p>
                  <p className="text-gray-700 font-medium mb-4">{member.specialization}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-teal-600 to-blue-700 rounded-2xl p-8 lg:p-12 text-white mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <Heart className="h-12 w-12 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Why Our Team Makes the Difference
            </h2>
            <p className="text-lg text-teal-50 mb-8">
              Every member of our team is carefully selected for their clinical expertise, compassion,
              and commitment to patient-centered care. We believe that exceptional healthcare is built
              on trust, communication, and genuine care for every individual we serve.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-2">Board Certified</h3>
                <p className="text-teal-50 text-sm">
                  All physicians are board-certified in their specialties with hospital medicine experience.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-2">Continuous Training</h3>
                <p className="text-teal-50 text-sm">
                  Regular training in the latest home care protocols, technology, and best practices.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-2">Compassionate Care</h3>
                <p className="text-teal-50 text-sm">
                  Selected for clinical skills and genuine empathy for patients and families.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Join Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Are you a healthcare professional passionate about delivering excellent care at home?
              We're always looking for talented, compassionate team members to join our mission.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('careers')}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
            >
              View Career Opportunities
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
