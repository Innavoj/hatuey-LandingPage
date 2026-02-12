'use server';

import {
  customerInquiryResponse,
  type CustomerInquiryResponseInput,
} from '@/ai/flows/customer-inquiry-response';

export async function getAIResponse(input: CustomerInquiryResponseInput) {
  try {
    const result = await customerInquiryResponse(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'No se pudo obtener una respuesta del asistente de IA.' };
  }
}
