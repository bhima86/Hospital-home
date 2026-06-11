import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import {
  Calendar,
  FileText,
  Activity,
  Video,
  CreditCard,
  User,
  Heart,
  TrendingUp,
  Clock,
  AlertCircle
} from 'lucide-react';

interface PatientPortalProps {
  onNavigate: (page: string) => void;
}

interface Profile {
  full_name: string;
  phone: string;
  date_of_birth: string;
}

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_type: string;
  status: string;
  care_team: { name: string };
}

interface VitalSign {
  blood_pressure_systolic: number;
  blood_pressure_diastolic: number;
  heart_rate: number;
  oxygen_saturation: number;
  recorded_at: string;
  alert_triggered: boolean;
}

export default function PatientPortal({ onNavigate }: PatientPortalProps) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [vitals, setVitals] = useState<VitalSign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    loadPortalData();
  }, [user]);

  const loadPortalData = async () => {
    if (!user) return;

    const [profileData, appointmentsData, vitalsData] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase
        .from('appointments')
        .select('*, care_team(name)')
        .eq('patient_id', user.id)
        .order('appointment_date', { ascending: false })
        .limit(5),
      supabase
        .from('vital_signs')
        .select('*')
        .eq('patient_id', user.id)
        .order('recorded_at', { ascending: false })
        .limit(5)
    ]);

    if (profileData.data) setProfile(profileData.data);
    if (appointmentsData.data) setAppointments(appointmentsData.data);
    if (vitalsData.data) setVitals(vitalsData.data);
    setLoading(false);
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      scheduled: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
      rescheduled: 'bg-yellow-100 text-yellow-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.full_name || 'Patient'}
          </h1>
          <p className="text-gray-600">Here's your health dashboard and care information</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Heart className="h-8 w-8" />
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Active</span>
            </div>
            <p className="text-teal-100 text-sm mb-1">Care Status</p>
            <p className="text-2xl font-bold">Under Care</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8" />
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                {appointments.filter(a => a.status === 'scheduled').length}
              </span>
            </div>
            <p className="text-blue-100 text-sm mb-1">Upcoming</p>
            <p className="text-2xl font-bold">Appointments</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-8 w-8" />
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Good</span>
            </div>
            <p className="text-green-100 text-sm mb-1">Health Trend</p>
            <p className="text-2xl font-bold">Stable</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Appointments</h2>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            {appointments.length > 0 ? (
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="border-l-4 border-teal-500 pl-4 py-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{apt.appointment_type}</p>
                        <p className="text-sm text-gray-600">
                          {apt.care_team?.name || 'Care Team'}
                        </p>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {new Date(apt.appointment_date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(apt.status)}`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No appointments scheduled</p>
            )}
            <button className="mt-6 w-full bg-teal-50 text-teal-600 py-2 rounded-lg font-medium hover:bg-teal-100 transition-colors">
              Schedule New Appointment
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Vital Signs</h2>
              <Activity className="h-5 w-5 text-gray-400" />
            </div>
            {vitals.length > 0 ? (
              <div className="space-y-4">
                {vitals[0] && (
                  <>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Blood Pressure</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {vitals[0].blood_pressure_systolic}/{vitals[0].blood_pressure_diastolic} mmHg
                        </p>
                      </div>
                      <Heart className="h-8 w-8 text-red-500" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Heart Rate</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {vitals[0].heart_rate} bpm
                        </p>
                      </div>
                      <Activity className="h-8 w-8 text-teal-500" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Oxygen Saturation</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {vitals[0].oxygen_saturation}%
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-500" />
                    </div>
                    {vitals[0].alert_triggered && (
                      <div className="flex items-start p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-yellow-900">Alert Triggered</p>
                          <p className="text-xs text-yellow-700">Care team has been notified</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No vital signs recorded yet</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <button className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left">
            <FileText className="h-8 w-8 text-teal-600 mb-4" />
            <h3 className="font-semibold text-gray-900 mb-1">Medical Records</h3>
            <p className="text-sm text-gray-600">View test results and reports</p>
          </button>

          <button className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left">
            <Video className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="font-semibold text-gray-900 mb-1">Telemedicine</h3>
            <p className="text-sm text-gray-600">Start video consultation</p>
          </button>

          <button className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left">
            <CreditCard className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="font-semibold text-gray-900 mb-1">Billing</h3>
            <p className="text-sm text-gray-600">View invoices and payments</p>
          </button>

          <button className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left">
            <User className="h-8 w-8 text-purple-600 mb-4" />
            <h3 className="font-semibold text-gray-900 mb-1">My Profile</h3>
            <p className="text-sm text-gray-600">Update personal information</p>
          </button>
        </div>

        <div className="mt-8 bg-teal-50 border border-teal-200 rounded-xl p-6">
          <div className="flex items-start">
            <Heart className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Need Immediate Assistance?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Our care team is available 24/7 for any urgent concerns or questions about your care.
              </p>
              <a
                href="tel:1-800-HOME-CARE"
                className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700"
              >
                Call 1-800-HOME-CARE
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
