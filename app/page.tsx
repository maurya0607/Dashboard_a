import { getCourses } from '@/lib/supabase';
import DashboardView from '@/components/DashboardView';

// Disable layout or fetch cache to get fresh db elements
export const revalidate = 0;

export default async function Page() {
  // Fetch courses from Supabase on the server side
  const courses = await getCourses();

  return <DashboardView initialCourses={courses} />;
}
