'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import {
  dischargeSummarySchema,
  DischargeSummaryFormData,
  personalDemographicsSchema,
  admissionDetailsSchema,
  diagnosisDetailsSchema,
  medicationDetailsSchema,
} from '@/lib/schema';
import { submitDischargeSummary } from './actions';

import { Header } from '@/components/header';
import { Stepper } from './components/stepper';
import PersonalDemographicsStep from './components/personal-demographics-step';
import AdmissionDetailsStep from './components/admission-details-step';
import DiagnosisDetailsStep from './components/diagnosis-details-step';
import MedicationDetailsStep from './components/medication-details-step';
import DocumentUploadStep from './components/document-upload-step';
import ReviewStep from './components/review-step';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  { id: 1, title: 'Personal Demographics', fields: Object.keys(personalDemographicsSchema.shape) },
  { id: 2, title: 'Admission Details', fields: Object.keys(admissionDetailsSchema.shape) },
  { id: 3, title: 'Diagnosis Details', fields: Object.keys(diagnosisDetailsSchema.shape) },
  { id: 4, title: 'Medication Details', fields: Object.keys(medicationDetailsSchema.shape) },
  { id: 5, title: 'Upload Documents', fields: [] },
  { id: 6, title: 'Review & Submit', fields: [] },
];

export default function NewDischargeSummaryPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const methods = useForm<DischargeSummaryFormData>({
    resolver: zodResolver(dischargeSummarySchema),
    defaultValues: {
      medications: [],
      documents: [],
    },
  });

  const handleNext = async () => {
    const fieldsToValidate = steps[currentStep - 1].fields as (keyof DischargeSummaryFormData)[];
    const isValid = await methods.trigger(fieldsToValidate);

    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: DischargeSummaryFormData) => {
    setIsSubmitting(true);
    const result = await submitDischargeSummary(data);
    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: "Success!",
        description: result.message,
      });
      router.push('/');
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: 'destructive',
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container mx-auto py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <Stepper currentStep={currentStep} steps={steps} />
            <div className="mt-8">
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <Card>
                  <CardContent className="p-6">
                    {currentStep === 1 && <PersonalDemographicsStep />}
                    {currentStep === 2 && <AdmissionDetailsStep />}
                    {currentStep === 3 && <DiagnosisDetailsStep />}
                    {currentStep === 4 && <MedicationDetailsStep />}
                    {currentStep === 5 && <DocumentUploadStep />}
                    {currentStep === 6 && <ReviewStep />}
                  </CardContent>
                </Card>

                <div className="mt-6 flex justify-between">
                  {currentStep > 1 ? (
                    <Button type="button" variant="outline" onClick={handleBack} disabled={isSubmitting}>
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                  ) : <div></div>}

                  {currentStep < steps.length ? (
                    <Button type="button" onClick={handleNext}>
                      Next
                    </Button>
                  ) : (
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Submit Report
                    </Button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </FormProvider>
  );
}
