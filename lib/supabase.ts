import { createClient } from '@supabase/supabase-js';
import { Course } from '@/types/course';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if Supabase keys are setup
const isConfigured = 
  supabaseUrl && 
  supabaseUrl !== 'your_supabase_url' && 
  supabaseUrl.trim() !== '' &&
  supabaseAnonKey && 
  supabaseAnonKey !== 'your_supabase_anon_key' && 
  supabaseAnonKey.trim() !== '';

export const supabase = isConfigured 
  ? createClient(supabaseUrl!, supabaseAnonKey!) 
  : null;

// Mock fallback data
export const MOCK_COURSES: Course[] = [
  { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Code' },
  { id: '2', title: 'Next.js Mastery', progress: 60, icon_name: 'Rocket' },
  { id: '3', title: 'TypeScript Deep Dive', progress: 85, icon_name: 'FileCode' },
  { id: '4', title: 'UI Animation', progress: 40, icon_name: 'Sparkles' },
];

export async function getCourses(): Promise<Course[]> {
  if (!supabase) {
    // Fake network delay for testing loading states
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return MOCK_COURSES;
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase query failed, falling back to mock data:', error.message);
      return MOCK_COURSES;
    }

    if (!data || data.length === 0) {
      return MOCK_COURSES;
    }

    return data as Course[];
  } catch (err) {
    console.warn('Supabase connection failed, using mock data:', err);
    return MOCK_COURSES;
  }
}
