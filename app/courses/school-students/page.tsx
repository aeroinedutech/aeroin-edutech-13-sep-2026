import { redirect } from 'next/navigation';

export default function SchoolCoursesPage() {
  redirect('/programs?category=school');
}
