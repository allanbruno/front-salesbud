import { LeadClassificationResult } from '../types/lead.types';

interface LeadResultProps {
  result: LeadClassificationResult;
  onNewLead: () => void;
}

const LeadResult = ({ result, onNewLead }: LeadResultProps) => {
  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'Quente':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'Morno':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'Frio':
        return 'text-blue-600 bg-blue-100 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-red-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-blue-600';
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Resultado da Classificação</h2>

      <div className="space-y-4">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700 mb-2">Score</p>
          <div className={`text-3xl font-bold ${getScoreColor(result.score)}`}>
            {result.score}/100
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm font-medium text-gray-700 mb-2">Classificação</p>
          <div className={`inline-block px-4 py-2 rounded-full border font-semibold ${getClassificationColor(result.classification)}`}>
            {result.classification}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Motivo</p>
          <div className="bg-gray-50 p-3 rounded-md border">
            <p className="text-sm text-gray-600">{result.reason}</p>
          </div>
        </div>
      </div>

      <button
        onClick={onNewLead}
        className="w-full mt-6 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200"
      >
        Classificar Novo Lead
      </button>
    </div>
  );
};

export default LeadResult;
