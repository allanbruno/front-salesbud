import { useState } from 'react';
import LeadForm from './components/LeadForm';
import LeadResult from './components/LeadResult';
import { classifyLead } from './services/api';
import { LeadInput, LeadClassificationResult } from './types/lead.types';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LeadClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmitLead = async (leadData: LeadInput) => {
    setLoading(true);
    setError(null);

    try {
      const classification = await classifyLead(leadData);
      setResult(classification);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado');
    } finally {
      setLoading(false);
    }
  };

  const handleNewLead = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">SalesBud</h1>
          <p className="mt-2 text-gray-600">Qualificação Inteligente de Leads</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md">
            <p className="text-sm">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {result ? (
          <LeadResult result={result} onNewLead={handleNewLead} />
        ) : (
          <LeadForm onSubmit={handleSubmitLead} loading={loading} />
        )}
      </div>
    </div>
  );
}

export default App;
