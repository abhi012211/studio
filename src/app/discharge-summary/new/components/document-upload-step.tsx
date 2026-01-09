'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { UploadCloud, FileText, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { summarizeUploadedDocuments } from '@/ai/flows/summarize-uploaded-documents';
import { toBase64 } from '@/lib/utils';
import { FormField, FormItem, FormControl, FormLabel, FormMessage } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';

export default function DocumentUploadStep() {
  const { setValue, getValues, watch } = useFormContext();
  const { toast } = useToast();
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  const files: File[] = watch('documents') || [];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      setValue('documents', [...(getValues('documents') || []), ...newFiles], { shouldValidate: true });
    }
  };

  const removeFile = (indexToRemove: number) => {
    const updatedFiles = files.filter((_, index) => index !== indexToRemove);
    setValue('documents', updatedFiles, { shouldValidate: true });
  };
  
  const handleSummarize = async () => {
    if (!files || files.length === 0) {
      toast({
        title: "No Documents",
        description: "Please upload documents to summarize.",
        variant: "destructive"
      });
      return;
    }

    setIsSummarizing(true);
    setValue('summary', 'Generating summary...');
    try {
      const dataUris = await Promise.all(files.map(toBase64));
      const result = await summarizeUploadedDocuments({ documentDataUris: dataUris });
      setValue('summary', result.summary, { shouldValidate: true });
      toast({
        title: "Success",
        description: "Documents summarized successfully."
      });
    } catch (error) {
      console.error(error);
      setValue('summary', 'Error generating summary.');
      toast({
        title: "AI Error",
        description: "Could not summarize documents.",
        variant: "destructive"
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <>
      <CardHeader>
        <CardTitle>Upload Documents</CardTitle>
        <CardDescription>Attach relevant documents like lab reports, old summaries, etc.</CardDescription>
      </CardHeader>
      <div className="space-y-6">
        <div>
          <label htmlFor="file-upload" className="relative cursor-pointer rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 flex flex-col items-center justify-center hover:border-primary transition-colors">
            <UploadCloud className="h-12 w-12 text-gray-400" />
            <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-gray-100">
              Click to upload or drag and drop
            </span>
            <span className="block text-xs text-gray-500 dark:text-gray-400">PDF, PNG, JPG, DOCX, etc.</span>
            <Input id="file-upload" name="file-upload" type="file" multiple className="sr-only" onChange={handleFileChange} />
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Attached Files:</h3>
            <ul className="divide-y divide-border rounded-md border">
              {files.map((file, index) => (
                <li key={index} className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-gray-500" />
                    <span className="text-sm font-medium truncate">{file.name}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeFile(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Document Summary</h3>
            <Button type="button" onClick={handleSummarize} disabled={isSummarizing || files.length === 0}>
              {isSummarizing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              Summarize with AI
            </Button>
          </div>
          <FormField
            control={useFormContext().control}
            name="summary"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">AI Document Summary</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Click 'Summarize with AI' to generate a summary of the uploaded documents."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </>
  );
}
