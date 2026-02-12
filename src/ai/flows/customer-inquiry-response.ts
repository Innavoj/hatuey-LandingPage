'use server';
/**
 * @fileOverview A Genkit flow that provides immediate answers to customer inquiries about Hatuey beer.
 *
 * - customerInquiryResponse - A function that handles customer inquiries.
 * - CustomerInquiryResponseInput - The input type for the customerInquiryResponse function.
 * - CustomerInquiryResponseOutput - The return type for the customerInquiryResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomerInquiryResponseInputSchema = z.object({
  question: z
    .string()
    .describe(
      "The customer's question about Hatuey beer, its products, ingredients, brewing process, or general beer-related topics."
    ),
});
export type CustomerInquiryResponseInput = z.infer<
  typeof CustomerInquiryResponseInputSchema
>;

const CustomerInquiryResponseOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      "The AI assistant's relevant and immediate answer to the customer's question."
    ),
});
export type CustomerInquiryResponseOutput = z.infer<
  typeof CustomerInquiryResponseOutputSchema
>;

export async function customerInquiryResponse(
  input: CustomerInquiryResponseInput
): Promise<CustomerInquiryResponseOutput> {
  return customerInquiryResponseFlow(input);
}

const inquiryPrompt = ai.definePrompt({
  name: 'customerInquiryPrompt',
  input: {schema: CustomerInquiryResponseInputSchema},
  output: {schema: CustomerInquiryResponseOutputSchema},
  prompt: `You are an AI customer service assistant for Hatuey beer. Your goal is to provide relevant and immediate answers to customer inquiries about Hatuey products, their ingredients, brewing process, or general beer-related topics. Be helpful and informative.\n\nCustomer Question: {{{question}}}`,
});

const customerInquiryResponseFlow = ai.defineFlow(
  {
    name: 'customerInquiryResponseFlow',
    inputSchema: CustomerInquiryResponseInputSchema,
    outputSchema: CustomerInquiryResponseOutputSchema,
  },
  async input => {
    const {output} = await inquiryPrompt(input);
    return output!;
  }
);
