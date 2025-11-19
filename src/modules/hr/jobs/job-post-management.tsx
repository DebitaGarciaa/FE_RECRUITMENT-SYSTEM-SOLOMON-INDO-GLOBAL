// src/modules/hr/jobs/job-post-management.tsx

'use client';
import * as React from 'react';
import { Search, MoreHorizontal, Trash2, Edit, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import SidebarAdmin from '@/components/custom/sidebar-admin';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// PATH ASUMSI DARI modules/hr/jobs/ ke components/job-details-modal
import { JobDetailsModal } from './components/job-details-modal'; 

const STATUS_OPTIONS = ['Open', 'Closed', 'Draft'];

// Definisikan ulang tipe data yang benar
type JobVacancy = {
    id: number;
    position: string;
    category: string;
    employmentType?: string;
    quota?: string;
    description?: string;
    requirements?: string;
    status?: string;
    createdAt?: string;
};

export function JobPostManagement() {
    const router = useRouter();
    const [jobRows, setJobRows] = React.useState<JobVacancy[]>([]);
    const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
    const [currentJob, setCurrentJob] = React.useState<JobVacancy | null>(null);

    React.useEffect(() => {
        try {
            // Memuat data dari LocalStorage
            const raw = localStorage.getItem('job_vacancies');
            const list = raw ? (JSON.parse(raw) as JobVacancy[]) : [];
            setJobRows(list);
        } catch (e) {
            console.error('Failed to parse job_vacancies from localStorage', e);
            setJobRows([]);
        }
    }, []);

    function updateJobStatus(id: number, newStatus: 'Open' | 'Closed' | 'Draft') {
        const updated = jobRows.map(r => r.id === id ? { ...r, status: newStatus } : r);
        setJobRows(updated);
        try {
            localStorage.setItem('job_vacancies', JSON.stringify(updated));
            alert(`Job ID ${id} status set to ${newStatus}.`);
        } catch (e) {
            console.error('Failed to update localStorage', e);
        }
    }

    // Fungsi untuk tombol Publish
    function handlePublish(id: number) {
        updateJobStatus(id, 'Open');
    }

    // Fungsi untuk Close
    function handleClose(id: number) {
        if (!confirm('Are you sure you want to close this job posting and archive it?')) return;
        updateJobStatus(id, 'Closed');
    }

    function handleDelete(id: number) {
        if (!confirm('Delete this job posting?')) return;
        const filtered = jobRows.filter(r => r.id !== id);
        setJobRows(filtered);
        try {
            localStorage.setItem('job_vacancies', JSON.stringify(filtered));
            alert(`Job ID ${id} deleted.`);
        } catch (e) {
            console.error('Failed to update localStorage', e);
        }
    }

    function handleView(job: JobVacancy) {
        setCurrentJob(job);
        setIsViewModalOpen(true);
    }

    function handleEdit(id: number) {
        router.push(`/hr/jobs/new?jobId=${id}`); 
    }

    return (
        <div className="flex gap-6">
            <SidebarAdmin />
            <div className="flex-1 space-y-6">
            {/* Modal for viewing details */}
            <JobDetailsModal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} jobData={currentJob} />
            <h1 className="text-3xl font-bold">Job Post Management</h1>
            <p className="text-gray-600">Create, edit, and manage all company job vacancies.</p>

            {/* KONTROL UTAMA: Search, Filter, & Tombol Add New Job */}
            <div className="flex justify-between items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
                
                {/* KIRI: Search Bar dan Filters */}
                <div className="flex items-center space-x-4">
                    
                    {/* Search Input */}
                    <div className="relative w-72">
                        <Input
                            placeholder="Search..."
                            className="pl-8"
                        />
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    </div>

                    {/* Filter Dropdowns (Contoh) */}
                    <Select>
                        <SelectTrigger className="w-[150px] text-sm">
                            <SelectValue placeholder="Position" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="manager">Manager</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select>
                        <SelectTrigger className="w-[150px] text-sm">
                            <SelectValue placeholder="Division" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="it">IT</SelectItem>
                        </SelectContent>
                    </Select>
                    
                    <Select>
                        <SelectTrigger className="w-[120px] text-sm">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            {STATUS_OPTIONS.map(status => (
                                <SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                
                {/* KANAN: Add New Job Button */}
                <Button 
                    className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
                    onClick={() => router.push('/hr/jobs/new')} 
                >
                    + Add New Job
                </Button>
            </div>


            {/* TABEL DATA */}
            <Card className="shadow-lg">
                <CardHeader className="grid grid-cols-6 gap-4 font-semibold text-gray-700 border-b pb-3">
                    {/* Header Tabel */}
                    <div>Position</div>
                    <div>Status</div>
                    <div>Category</div>
                    <div>Quota Field</div>
                    <div>Total Applicants</div>
                    <div>Actions</div>
                </CardHeader>

                <CardContent className="divide-y p-0">
                    {jobRows && jobRows.length > 0 ? (
                        jobRows.map((row, index) => (
                            <div key={row.id} className={`grid grid-cols-6 gap-4 py-3 px-6 text-gray-800 ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
                                <div className="font-medium">{row.position}</div>
                                <div className={row.status === 'Open' ? 'font-medium text-green-600' : (row.status === 'Closed' ? 'text-red-500' : 'text-gray-500')}>{row.status}</div>
                                <div>{row.category}</div>
                                <div>{row.quota}</div>
                                <div>-</div>
                                <div className="flex items-center justify-end space-x-2">
                                    <Button size="sm" variant="outline" onClick={() => handleView(row)}>View</Button>

                                    {/* Tombol Publish yang SELALU MUNCUL, tetapi DISABLED jika status sudah 'Open' */}
                                    <Button 
                                        size="sm" 
                                        className="bg-green-100 text-green-700 hover:bg-green-200 disabled:bg-gray-100 disabled:text-gray-500" 
                                        onClick={() => handlePublish(row.id)}
                                        disabled={row.status === 'Open'} // Nonaktif jika status sudah Open
                                    >
                                        Publish
                                    </Button>
                                    

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm" className="p-2">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => handleEdit(row.id)}>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Edit
                                            </DropdownMenuItem>
                                            
                                            {/* OPSI CLOSE HANYA MUNCUL JIKA STATUS BUKAN CLOSED */}
                                            {row.status !== 'Closed' && (
                                                <>
                                                    <DropdownMenuItem onClick={() => handleClose(row.id)} className="text-orange-600 focus:text-orange-700">
                                                        <XCircle className="mr-2 h-4 w-4" />
                                                        Close & Archive
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                </>
                                            )}
                                            
                                            <DropdownMenuItem onClick={() => handleDelete(row.id)}>
                                                <Trash2 className="mr-2 h-4 w-4 text-red-500" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-12 px-6 text-center text-gray-500">
                                No active job postings found. Click + Add New Job to start.
                            </div>
                    )}
                </CardContent>
            </Card>
            
            {/* PAGINATION */}
            <div className="flex justify-end items-center space-x-2 text-sm text-gray-600">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <span className="px-2 font-medium">1</span>
                <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
        </div>
        </div>
    );
}