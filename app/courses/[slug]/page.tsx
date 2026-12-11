import { redirect } from 'next/navigation';

export default function CourseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  redirect(`/programs/${params.slug}`);
}
