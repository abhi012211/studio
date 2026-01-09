'use client';

import { useFormContext } from 'react-hook-form';
import { format } from 'date-fns';
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DischargeSummaryFormData, Medication } from '@/lib/schema';
import { Separator } from '@/components/ui/separator';

function ReviewField({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-3 gap-4">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-sm col-span-2">{value}</dd>
    </div>
  );
}

export default function ReviewStep() {
  const { getValues } = useFormContext<DischargeSummaryFormData>();
  const data = getValues();

  return (
    <>
      <CardHeader>
        <CardTitle>Review & Submit</CardTitle>
        <CardDescription>Please review all the information below before submitting.</CardDescription>
      </CardHeader>

      <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3', 'item-4', 'item-5']} className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Personal Demographics</AccordionTrigger>
          <AccordionContent>
            <dl className="space-y-4">
              <ReviewField label="Full Name" value={data.fullName} />
              <ReviewField label="Patient UID" value={data.patientUid} />
              <ReviewField label="Age" value={data.age} />
              <ReviewField label="Gender" value={data.gender} />
              <ReviewField label="City" value={data.city} />
              <ReviewField label="State" value={data.state} />
              <ReviewField label="Contact" value={data.contact} />
            </dl>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger>Admission Details</AccordionTrigger>
          <AccordionContent>
            <dl className="space-y-4">
              <ReviewField label="Hospital Name" value={data.hospitalName} />
              <ReviewField label="Doctor Name" value={data.doctorName} />
              <ReviewField label="Admission Date" value={data.admissionDate && format(data.admissionDate, 'PPP')} />
              <ReviewField label="Discharge Date" value={data.dischargeDate && format(data.dischargeDate, 'PPP')} />
              <ReviewField label="Reason for Admission" value={<p className="whitespace-pre-wrap">{data.reasonForAdmission}</p>} />
            </dl>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-3">
          <AccordionTrigger>Diagnosis Details</AccordionTrigger>
          <AccordionContent>
             <dl className="space-y-4">
                <ReviewField label="Final Diagnosis" value={<p className="whitespace-pre-wrap">{data.finalDiagnosis}</p>} />
                <ReviewField label="Co-morbidity" value={<p className="whitespace-pre-wrap">{data.coMorbidity}</p>} />
            </dl>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-4">
          <AccordionTrigger>Medication Details</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-6">
                {data.medications?.map((med: Medication, index: number) => (
                    <div key={med.id}>
                        <h4 className="font-semibold mb-4">Medication #{index + 1}</h4>
                        <dl className="space-y-4">
                            <ReviewField label="Medicine Name" value={med.medicineName} />
                            <ReviewField label="Type" value={med.medicineType} />
                            <ReviewField label="Dosage" value={med.dosage} />
                            <ReviewField label="Frequency" value={med.frequency} />
                            <ReviewField label="Timing" value={med.dosageTiming} />
                            <ReviewField label="Start Date" value={med.startDate && format(med.startDate, 'PPP')} />
                            <ReviewField label="End Date" value={med.endDate && format(med.endDate, 'PPP')} />
                            <ReviewField label="Instructions" value={med.instruction} />
                            <ReviewField label="Missed Dose" value={med.missedDosageInstruction} />
                            <ReviewField label="Interactions" value={med.drugInteraction} />
                        </dl>
                        {index < data.medications.length - 1 && <Separator className="mt-6" />}
                    </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-5">
          <AccordionTrigger>Uploaded Documents</AccordionTrigger>
          <AccordionContent>
            <dl className="space-y-4">
                <ReviewField label="Attached Files" value={
                    data.documents && data.documents.length > 0 ? (
                        <ul className="list-disc pl-5">
                            {data.documents.map((file, index) => <li key={index}>{file.name}</li>)}
                        </ul>
                    ) : "No documents attached."
                }/>
                <ReviewField label="AI Summary" value={<p className="whitespace-pre-wrap">{data.summary || 'No summary generated.'}</p>} />
            </dl>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
}
