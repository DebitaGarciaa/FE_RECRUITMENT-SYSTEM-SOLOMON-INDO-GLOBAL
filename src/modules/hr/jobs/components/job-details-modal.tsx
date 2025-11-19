// src/modules/hr/jobs/components/job-details-modal.tsx
'use client';

import * as React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface JobDetailsModalProps {
	isOpen: boolean;
	onClose: () => void;
	jobData: any;
}

export function JobDetailsModal({ isOpen, onClose, jobData }: JobDetailsModalProps) {
	if (!jobData) return null;

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-xl">
				<DialogHeader>
					<DialogTitle className="text-xl">{jobData.position} ({jobData.category})</DialogTitle>
					<DialogDescription className="text-sm">Job Vacancy ID: {jobData.id}</DialogDescription>
				</DialogHeader>

				<div className="py-4 space-y-4 text-gray-700">
					<div className="flex justify-between border-b pb-2">
						<div>
							<p className="text-xs text-gray-500">Employment Type</p>
							<p className="font-medium">{jobData.employmentType}</p>
						</div>
						<div>
							<p className="text-xs text-gray-500">Quota / Status</p>
							<div className="text-xs font-medium flex items-center gap-2">
								<span>{jobData.quota} Total</span>
								<Badge>{jobData.status}</Badge>
							</div>
						</div>
					</div>

					<div>
						<h4 className="font-semibold text-base mb-1">Job Description</h4>
						<p className="text-sm whitespace-pre-wrap">{jobData.description}</p>
					</div>

					<div>
						<h4 className="font-semibold text-base mb-1">Requirements</h4>
						<p className="text-sm whitespace-pre-wrap">{jobData.requirements}</p>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}

