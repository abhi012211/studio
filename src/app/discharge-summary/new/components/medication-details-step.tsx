'use client';

import { useState } from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Plus, Trash2, Wand2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { suggestMedicationInstructions } from '@/ai/flows/suggest-medication-instructions';
import { useToast } from '@/hooks/use-toast';

export default function MedicationDetailsStep() {
  const form = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'medications',
  });
  const [suggestionStates, setSuggestionStates] = useState<{[key: number]: boolean}>({});
  const { toast } = useToast();

  const handleAddMedication = () => {
    append({
      id: crypto.randomUUID(),
      medicineName: '',
      medicineType: '',
      dosage: '',
      frequency: '',
      dosageTiming: '',
      startDate: new Date(),
      endDate: new Date(),
      instruction: '',
      missedDosageInstruction: '',
      drugInteraction: '',
    });
  };

  const handleSuggestDetails = async (index: number) => {
    const medicineName = form.getValues(`medications.${index}.medicineName`);
    if (!medicineName) {
      toast({ title: "Missing Information", description: "Please enter a medicine name first.", variant: "destructive" });
      return;
    }
    
    setSuggestionStates(prev => ({...prev, [index]: true}));
    try {
      const result = await suggestMedicationInstructions({ medicationName });
      form.setValue(`medications.${index}.dosage`, result.suggestedDosage, { shouldValidate: true });
      form.setValue(`medications.${index}.instruction`, result.suggestedInstructions, { shouldValidate: true });
      toast({ title: "Success", description: `Details suggested for ${medicineName}.` });
    } catch (error) {
      console.error(error);
      toast({ title: "AI Error", description: "Could not suggest medication details.", variant: "destructive" });
    } finally {
      setSuggestionStates(prev => ({...prev, [index]: false}));
    }
  };

  return (
    <>
      <CardHeader>
        <CardTitle>Medication Details</CardTitle>
        <CardDescription>Add all prescribed medications for the patient.</CardDescription>
      </CardHeader>

      <div className="space-y-6">
        {fields.map((field, index) => (
          <Card key={field.id} className="bg-slate-50 dark:bg-slate-900/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Medication #{index + 1}</CardTitle>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-destructive hover:text-destructive"
                onClick={() => remove(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name={`medications.${index}.medicineName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medicine Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Atorvastatin" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`medications.${index}.medicineType`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medicine Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Tablet" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name={`medications.${index}.dosage`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dosage</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 40mg" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`medications.${index}.frequency`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Frequency</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Once daily" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name={`medications.${index}.dosageTiming`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dosage Timing</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., At bedtime" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div className="flex items-end space-x-2">
                    <FormField
                      control={form.control}
                      name={`medications.${index}.instruction`}
                      render={({ field }) => (
                        <FormItem className="flex-grow">
                          <FormLabel>Instruction</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Take with food" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <Button type="button" variant="outline" size="icon" onClick={() => handleSuggestDetails(index)} disabled={suggestionStates[index]}>
                        {suggestionStates[index] ? <Loader2 className="h-4 w-4 animate-spin"/> : <Wand2 className="h-4 w-4" />}
                        <span className="sr-only">Suggest Details</span>
                    </Button>
                </div>
                <FormField
                  control={form.control}
                  name={`medications.${index}.startDate`}
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Start Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`medications.${index}.endDate`}
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>End Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <Separator />
                
              <div className="space-y-4">
                 <FormField
                  control={form.control}
                  name={`medications.${index}.missedDosageInstruction`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Missed Dosage Instruction (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Take as soon as you remember" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`medications.${index}.drugInteraction`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Drug Interaction (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Avoid grapefruit juice" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

            </CardContent>
          </Card>
        ))}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleAddMedication}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Another Medication
        </Button>
        <FormMessage>{form.formState.errors.medications?.message}</FormMessage>
      </div>
    </>
  );
}
