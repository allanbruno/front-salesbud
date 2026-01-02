import axios from 'axios';
import { LeadInput, LeadClassificationResult, ApiResponse } from '../types/lead.types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const classifyLead = async (leadData: LeadInput): Promise<LeadClassificationResult> => {
  try {
    const response = await api.post<ApiResponse<LeadClassificationResult>>('/leads/classify', leadData);
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Erro ao classificar lead');
    }
    throw new Error('Erro inesperado ao classificar lead');
  }
};

export default api;
