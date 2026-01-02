export interface LeadInput {
  name: string;
  company: string;
  role: string;
  message: string;
}

export interface LeadClassificationResult {
  score: number;
  classification: 'Quente' | 'Morno' | 'Frio';
  reason: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
}
