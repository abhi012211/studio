'use client';

import { useFormContext } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DiagnosisDetailsStep() {
  const form = useFormContext();

  return (
    <>
      <CardHeader>
        <CardTitle>Diagnosis Details</CardTitle>
        <CardDescription>Enter the final diagnosis and any co-morbidities.</CardDescription>
      </CardHeader>
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="finalDiagnosis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Final Diagnosis at Discharge</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Myocardial Infarction"
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="coMorbidity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Co-morbidity (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Type 2 Diabetes, Hypertension"
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </>
  );
}
