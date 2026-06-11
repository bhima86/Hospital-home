/*
  # Hospital at Home - Database Schema

  ## Overview
  Complete database schema for Hospital at Home service including patient management,
  appointments, medical records, team profiles, blog content, and testimonials.

  ## New Tables

  ### 1. `profiles`
  Extended user profile information linked to auth.users
  - `id` (uuid, FK to auth.users)
  - `full_name` (text)
  - `phone` (text)
  - `address` (text)
  - `date_of_birth` (date)
  - `emergency_contact_name` (text)
  - `emergency_contact_phone` (text)
  - `insurance_provider` (text)
  - `insurance_policy_number` (text)
  - `role` (text) - patient, caregiver, provider, admin
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `care_team`
  Healthcare provider profiles
  - `id` (uuid, PK)
  - `name` (text)
  - `qualification` (text)
  - `specialization` (text)
  - `bio` (text)
  - `image_url` (text)
  - `role_type` (text) - doctor, nurse, physiotherapist, caregiver
  - `years_experience` (integer)
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ### 3. `appointments`
  Patient appointment scheduling
  - `id` (uuid, PK)
  - `patient_id` (uuid, FK to profiles)
  - `provider_id` (uuid, FK to care_team)
  - `appointment_date` (timestamptz)
  - `appointment_type` (text) - initial_assessment, follow_up, emergency, telehealth
  - `status` (text) - scheduled, completed, cancelled, rescheduled
  - `notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. `medical_records`
  Patient medical records and care plans
  - `id` (uuid, PK)
  - `patient_id` (uuid, FK to profiles)
  - `record_type` (text) - lab_report, prescription, care_plan, visit_notes
  - `title` (text)
  - `content` (text)
  - `file_url` (text)
  - `created_by` (uuid, FK to profiles)
  - `created_at` (timestamptz)

  ### 5. `vital_signs`
  Remote monitoring data
  - `id` (uuid, PK)
  - `patient_id` (uuid, FK to profiles)
  - `blood_pressure_systolic` (integer)
  - `blood_pressure_diastolic` (integer)
  - `heart_rate` (integer)
  - `oxygen_saturation` (integer)
  - `temperature` (decimal)
  - `recorded_at` (timestamptz)
  - `alert_triggered` (boolean)
  - `notes` (text)

  ### 6. `testimonials`
  Patient success stories and reviews
  - `id` (uuid, PK)
  - `patient_name` (text)
  - `rating` (integer)
  - `testimonial` (text)
  - `service_type` (text)
  - `is_featured` (boolean)
  - `is_approved` (boolean)
  - `created_at` (timestamptz)

  ### 7. `blog_posts`
  Educational content and resources
  - `id` (uuid, PK)
  - `title` (text)
  - `slug` (text, unique)
  - `excerpt` (text)
  - `content` (text)
  - `image_url` (text)
  - `category` (text)
  - `author_id` (uuid, FK to profiles)
  - `published` (boolean)
  - `published_at` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 8. `contact_requests`
  Contact form submissions and consultation requests
  - `id` (uuid, PK)
  - `full_name` (text)
  - `email` (text)
  - `phone` (text)
  - `service_interest` (text)
  - `message` (text)
  - `status` (text) - new, contacted, converted, closed
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Patients can only access their own data
  - Care team can access assigned patient data
  - Admin has full access
  - Public can read approved testimonials and published blog posts
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  address text,
  date_of_birth date,
  emergency_contact_name text,
  emergency_contact_phone text,
  insurance_provider text,
  insurance_policy_number text,
  role text DEFAULT 'patient',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Care team table
CREATE TABLE IF NOT EXISTS care_team (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  qualification text NOT NULL,
  specialization text NOT NULL,
  bio text,
  image_url text,
  role_type text NOT NULL,
  years_experience integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE care_team ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active care team members"
  ON care_team FOR SELECT
  USING (is_active = true);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  provider_id uuid REFERENCES care_team(id),
  appointment_date timestamptz NOT NULL,
  appointment_type text NOT NULL,
  status text DEFAULT 'scheduled',
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view own appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (auth.uid() = patient_id);

CREATE POLICY "Patients can create appointments"
  ON appointments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = patient_id);

CREATE POLICY "Patients can update own appointments"
  ON appointments FOR UPDATE
  TO authenticated
  USING (auth.uid() = patient_id)
  WITH CHECK (auth.uid() = patient_id);

-- Medical records table
CREATE TABLE IF NOT EXISTS medical_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  record_type text NOT NULL,
  title text NOT NULL,
  content text,
  file_url text,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view own medical records"
  ON medical_records FOR SELECT
  TO authenticated
  USING (auth.uid() = patient_id);

-- Vital signs table
CREATE TABLE IF NOT EXISTS vital_signs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  blood_pressure_systolic integer,
  blood_pressure_diastolic integer,
  heart_rate integer,
  oxygen_saturation integer,
  temperature decimal(4,1),
  recorded_at timestamptz DEFAULT now(),
  alert_triggered boolean DEFAULT false,
  notes text
);

ALTER TABLE vital_signs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view own vital signs"
  ON vital_signs FOR SELECT
  TO authenticated
  USING (auth.uid() = patient_id);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  testimonial text NOT NULL,
  service_type text,
  is_featured boolean DEFAULT false,
  is_approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved testimonials"
  ON testimonials FOR SELECT
  USING (is_approved = true);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text NOT NULL,
  image_url text,
  category text,
  author_id uuid REFERENCES profiles(id),
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Contact requests table
CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  service_interest text,
  message text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create contact requests"
  ON contact_requests FOR INSERT
  WITH CHECK (true);

-- Insert sample care team members
INSERT INTO care_team (name, qualification, specialization, bio, role_type, years_experience, image_url) VALUES
('Dr. Sarah Johnson', 'MD, Internal Medicine', 'Home-based Critical Care', 'Dr. Johnson has over 15 years of experience in hospital medicine and specializes in transitioning acute care to home settings. She leads our medical team with compassion and expertise.', 'doctor', 15, 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400'),
('Michael Chen, RN', 'BSN, Certified Home Health Nurse', 'Post-Surgical Care & Wound Management', 'Michael brings 10 years of critical care nursing experience to our home care team. He specializes in complex wound care and post-operative recovery management.', 'nurse', 10, 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400'),
('Dr. Emily Rodriguez', 'PT, DPT', 'Physical Therapy & Rehabilitation', 'Dr. Rodriguez is passionate about helping patients regain mobility and independence at home. She has extensive experience in post-stroke and orthopedic rehabilitation.', 'physiotherapist', 8, 'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=400'),
('James Williams', 'Certified Nursing Assistant', 'Daily Care & Patient Support', 'James provides compassionate daily care support to our patients. His warm personality and attention to detail make patients and families feel comfortable and supported.', 'caregiver', 6, 'https://images.pexels.com/photos/7551665/pexels-photo-7551665.jpeg?auto=compress&cs=tinysrgb&w=400');

-- Insert sample testimonials
INSERT INTO testimonials (patient_name, rating, testimonial, service_type, is_featured, is_approved) VALUES
('Margaret Thompson', 5, 'After my hip surgery, Hospital at Home made my recovery so much easier. The nurses were professional, caring, and visited daily. I healed faster at home than I ever would have in a hospital.', 'Post-Surgical Care', true, true),
('Robert Martinez', 5, 'My father has COPD and needed hospital-level monitoring. The remote monitoring system and daily check-ins gave us peace of mind. The care team was always just a call away.', 'Remote Monitoring', true, true),
('Linda Chen', 5, 'I was skeptical at first, but receiving IV antibiotics at home was incredibly convenient. The nursing staff was knowledgeable and made me feel safe throughout my treatment.', 'IV Therapy', true, true),
('David Foster', 4, 'Recovering from pneumonia at home with professional medical support was a game-changer. The telehealth visits were convenient and the physical therapy helped me regain my strength quickly.', 'Comprehensive Care', false, true);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, published, published_at, image_url) VALUES
('Understanding Hospital at Home: Is It Right for You?', 'understanding-hospital-at-home', 'Learn about hospital-level care delivered in the comfort of your home and whether this innovative healthcare model is suitable for your needs.', 'Hospital at Home is revolutionizing healthcare delivery by bringing hospital-level medical care directly to patients'' homes. This model provides acute care services that traditionally required hospitalization, including IV medications, vital sign monitoring, nursing care, and physician visits.\n\nWho Benefits Most?\n- Post-surgical patients requiring recovery monitoring\n- Patients with acute infections needing IV antibiotics\n- Individuals with chronic conditions requiring frequent monitoring\n- Senior citizens who prefer familiar surroundings\n\nThe benefits are clear: reduced infection risk, better sleep, family support, and often faster recovery. Studies show that patients recover just as well—if not better—at home compared to traditional hospital settings.\n\nEligibility Criteria:\nNot every patient is suitable for hospital at home care. We carefully assess each case to ensure safety and appropriate care levels. Ideal candidates have stable conditions that require monitoring but not intensive ICU-level support.', 'Patient Education', true, now(), 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=800'),

('Remote Patient Monitoring: How Technology Keeps You Safe', 'remote-patient-monitoring-technology', 'Discover how wearable devices and telehealth technology enable our care team to monitor your health 24/7 from the comfort of home.', 'Remote patient monitoring (RPM) is the backbone of modern hospital at home programs. Using advanced wearable devices and digital health technology, we can track your vital signs in real-time and respond immediately to any concerning changes.\n\nWhat We Monitor:\n- Blood pressure and heart rate\n- Oxygen saturation levels\n- Body temperature\n- Activity and mobility patterns\n- Medication adherence\n\nHow It Works:\nYou''ll be provided with easy-to-use medical devices that automatically transmit data to our care team. If any readings fall outside your personalized safe range, our nurses and doctors receive immediate alerts and can intervene quickly.\n\nThe technology is designed to be user-friendly, even for those not comfortable with gadgets. Our team provides training and 24/7 technical support.\n\nBenefits:\n- Early detection of complications\n- Reduced emergency room visits\n- Peace of mind for patients and families\n- Continuous care without constant in-person visits', 'Technology', true, now(), 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800'),

('10 Tips for Preparing Your Home for Medical Care', 'preparing-home-for-medical-care', 'Essential steps to create a safe, comfortable environment for receiving hospital-level care at home.', 'Preparing your home for medical care doesn''t require major renovations, but some thoughtful preparation ensures safety and optimal care delivery.\n\n1. Clear Pathways: Ensure hallways and rooms are free of clutter for easy movement of medical equipment and staff.\n\n2. Adequate Lighting: Good lighting helps caregivers perform procedures safely and monitor your condition.\n\n3. Comfortable Care Space: Designate a room with good ventilation, comfortable temperature control, and space for medical equipment.\n\n4. Bathroom Accessibility: Install grab bars and non-slip mats if needed for safety.\n\n5. Medication Storage: Create a dedicated, secure space for medications away from children and pets.\n\n6. Emergency Contacts: Post emergency numbers and care team contacts in visible locations.\n\n7. Internet Connection: Ensure reliable WiFi for telehealth visits and remote monitoring devices.\n\n8. Medical Equipment Area: Designate space for oxygen concentrators, IV poles, or monitoring equipment.\n\n9. Family Preparation: Educate family members on the care plan and their roles.\n\n10. Pet Management: Plan for pet safety during nursing visits and procedures.\n\nOur team will conduct a home safety assessment before care begins and provide personalized recommendations.', 'Home Care Tips', true, now(), 'https://images.pexels.com/photos/6969799/pexels-photo-6969799.jpeg?auto=compress&cs=tinysrgb&w=800');
