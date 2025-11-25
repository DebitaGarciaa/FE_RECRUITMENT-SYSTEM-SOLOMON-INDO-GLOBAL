import type { Metadata } from 'next';
// Import komponen form. (Path import disesuaikan dengan struktur folder Anda)
import { NewJobForm } from '@/modules/hr/jobs/new-job-form'; 
// Atau jika path Anda relatif: import { NewJobForm } from '../../../../modules/hr/jobs/new-job-form';

export const metadata: Metadata = {
  title: 'Post New Vacancy | HR Dashboard',
  description: 'Create a new job posting and set recruitment quota.',
};

export default function NewJobPage() {
  return (
    // HAPUS wrapper <div> dan <h1>.
    // Langsung panggil komponen form saja.
    // Form ini sudah membawa layout card, judul, dan padding-nya sendiri.
    <NewJobForm />
  );
}