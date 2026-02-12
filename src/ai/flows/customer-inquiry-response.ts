'use server';
/**
 * @fileOverview Un flujo de Genkit que proporciona respuestas inmediatas a las consultas de los clientes sobre la cerveza Hatuey.
 *
 * - customerInquiryResponse - Una función que maneja las consultas de los clientes.
 * - CustomerInquiryResponseInput - El tipo de entrada para la función customerInquiryResponse.
 * - CustomerInquiryResponseOutput - El tipo de devolución para la función customerInquiryResponse.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomerInquiryResponseInputSchema = z.object({
  question: z
    .string()
    .describe(
      "La pregunta del cliente sobre la cerveza Hatuey, sus productos, ingredientes, proceso de elaboración o temas generales relacionados con la cerveza."
    ),
});
export type CustomerInquiryResponseInput = z.infer<
  typeof CustomerInquiryResponseInputSchema
>;

const CustomerInquiryResponseOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      "La respuesta relevante e inmediata del asistente de IA a la pregunta del cliente."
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
  prompt: `Eres un asistente de servicio al cliente de IA para la cerveza Hatuey. Tu objetivo es proporcionar respuestas relevantes e inmediatas a las consultas de los clientes sobre los productos Hatuey, sus ingredientes, proceso de elaboración o temas generales relacionados con la cerveza. Sé útil e informativo.\n\nPregunta del cliente: {{{question}}}`,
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
