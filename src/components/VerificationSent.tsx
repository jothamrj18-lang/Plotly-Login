import { Button } from './ui/button';

interface VerificationSentProps {
  onBack: () => void;
  onNext: () => void;
}

export function VerificationSent({ onBack, onNext }: VerificationSentProps) {
  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-indigo-600 mb-6">Plotly</h1>
        <h2 className="text-gray-800 tracking-wide">VERIFICATION SENT</h2>
        <p className="text-gray-600 text-sm mt-2">
          Please check your email for a verification link.
        </p>
      </div>

      <Button
        onClick={onNext}
        className="w-full bg-teal-400 hover:bg-teal-500 text-white rounded-xl mb-4">
        Continue
      </Button>

      <div className="text-center">
        <button
          onClick={onBack}
          className="text-teal-400 hover:text-teal-500 text-sm">
          Back
        </button>
      </div>
    </div>
  );
}