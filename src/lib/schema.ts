import { z } from 'zod';

export const personalDemographicsSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  age: z.coerce.number().positive('Age must be a positive number').int(),
  gender: z.enum(['Male', 'Female', 'Other'], { required_error: 'Please select a gender.' }),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  contact: z.string().min(10, 'Enter a valid contact number'),
  patientUid: z.string().min(1, 'Patient UID is required'),
});

export const admissionDetailsSchema = z.object({
  hospitalName: z.string().min(1, 'Hospital name is required'),
  doctorName: z.string().min(1, 'Doctor name is required'),
  admissionDate: z.date({ required_error: 'Admission date is required' }),
  dischargeDate: z.date({ required_error: 'Discharge date is required' }),
  reasonForAdmission: z.string().min(1, 'Reason for admission is required'),
});

export const diagnosisDetailsSchema = z.object({
  finalDiagnosis: z.string().min(1, 'Final diagnosis is required'),
  coMorbidity: z.string().optional(),
});

export const medicationSchema = z.object({
  id: z.string(),
  medicineName: z.string().min(1, 'Medicine name is required'),
  medicineType: z.string().min(1, 'Medicine type is required'),
  dosage: z.string().min(1, 'Dosage is required'),
  frequency: z.string().min(1, 'Frequency is required'),
  dosageTiming: z.string().min(1, 'Dosage timing is required'),
  startDate: z.date({ required_error: 'Start date is required' }),
  endDate: z.date({ required_error: 'End date is required' }),
  instruction: z.string().optional(),
  missedDosageInstruction: z.string().optional(),
  drugInteraction: z.string().optional(),
});

export const medicationDetailsSchema = z.object({
  medications: z.array(medicationSchema).min(1, 'At least one medication is required.'),
});

// We are not directly validating file objects with Zod for the form,
// as they are handled on the client.
export const documentUploadSchema = z.object({
  documents: z.custom<File[]>().optional(),
  summary: z.string().optional(),
});

export const dischargeSummarySchema = personalDemographicsSchema
  .merge(admissionDetailsSchema)
  .merge(diagnosisDetailsSchema)
  .merge(medicationDetailsSchema)
  .merge(documentUploadSchema);

export type DischargeSummaryFormData = z.infer<typeof dischargeSummarySchema>;
export type Medication = z.infer<typeof medicationSchema>;
