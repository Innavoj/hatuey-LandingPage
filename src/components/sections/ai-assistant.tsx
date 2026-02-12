'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Loader2 } from 'lucide-react';

import { getAIResponse } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const formSchema = z.object({
  question: z.string().min(10, {
    message: 'Please ask a more detailed question (at least 10 characters).',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function AiAssistant() {
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setAiResponse(null);
    const result = await getAIResponse(values);
    setIsLoading(false);

    if (result.success && result.data?.answer) {
      setAiResponse(result.data.answer);
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: result.error || 'Could not get a response. Please try again.',
      });
    }
  }

  return (
    <section id="ai-assistant" className="py-16 md:py-24 bg-background">
      <div className="container max-w-3xl mx-auto">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Ask Our AI Expert</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Have questions about our beer, brewing process, or history? Our AI assistant is here to help.
            </p>
        </div>
        
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="e.g., What kind of hops are in the Hatuey IPA?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Getting Answer...
                    </>
                  ) : (
                    'Ask Question'
                  )}
                </Button>
              </form>
            </Form>

            {(isLoading || aiResponse) && (
              <div className="mt-6 space-y-4">
                {isLoading && (
                  <div className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarFallback>
                        <Bot />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex items-center space-x-2 pt-2">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse"></div>
                    </div>
                  </div>
                )}
                {aiResponse && (
                   <div className="flex items-start space-x-4">
                     <Avatar>
                       <AvatarFallback className="bg-accent text-accent-foreground">
                         <Bot />
                       </AvatarFallback>
                     </Avatar>
                     <div className="prose prose-sm max-w-none rounded-md bg-secondary p-4 text-secondary-foreground">
                       <p className='m-0'>{aiResponse}</p>
                     </div>
                   </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
