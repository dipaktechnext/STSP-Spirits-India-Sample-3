import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, MapPin, CheckCircle2 } from 'lucide-react';
import { INDIAN_STATES_COMPLIANCE } from '../data/compliance';

interface AgeVerificationModalProps {
  isOpen: boolean;
  onVerified: (state: string, age: number) => void;
  currentState: string;
}

export const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({
  isOpen,
  onVerified,
  currentState,
}) => {
  const [selectedState, setSelectedState] = useState<string>(currentState || 'Karnataka');
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(true);
  const [birthYear, setBirthYear] = useState<string>('2000');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const currentYear = new Date().getFullYear();
  const calculatedAge = currentYear - (parseInt(birthYear, 10) || 2000);
  const stateLegalInfo = INDIAN_STATES_COMPLIANCE[selectedState] || INDIAN_STATES_COMPLIANCE['Karnataka'];
  const minRequiredAge = stateLegalInfo.minAge;

  const handleVerify = () => {
    if (calculatedAge < minRequiredAge) {
      setErrorMsg(`You must be at least ${minRequiredAge} years old to access and purchase spirits in ${selectedState}.`);
      return;
    }
    if (!agreedToTerms) {
      setErrorMsg('Please confirm that you agree to responsible drinking and local excise regulations.');
      return;
    }
    setErrorMsg('');
    onVerified(selectedState, calculatedAge);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
      {/* Background ambient lighting */}
      <div className="absolute w-[500px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-[#C5A059]/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-center overflow-hidden">
        {/* Top Gold Ornament Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

        {/* Royal Crest / Monogram */}
        <div className="mx-auto w-16 h-16 rounded-full bg-[#141414] border border-[#C5A059]/40 flex items-center justify-center mb-5 shadow-lg shadow-[#C5A059]/10">
          <span className="font-serif-luxury text-2xl font-bold text-[#C5A059] tracking-widest">
            STSP
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#C5A059]/30 text-[#C5A059] text-xs font-medium uppercase tracking-wider mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          Legal Drinking Age & State Compliance
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed] tracking-wide mt-2">
          Raise the Spirit of India
        </h2>
        <p className="text-[#9a9a9a] text-sm mt-2 max-w-sm mx-auto leading-relaxed">
          Welcome to the house of STSP Spirits. In accordance with Indian state excise regulations, please confirm your legal drinking age and delivery jurisdiction.
        </p>

        {/* Selection Form */}
        <div className="mt-6 space-y-4 text-left">
          {/* State Jurisdiction Picker */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-medium mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Select Your State / Jurisdiction
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setErrorMsg('');
              }}
              className="w-full bg-[#141414] border border-[#C5A059]/30 rounded-lg px-3.5 py-2.5 text-[#f5f2ed] text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
            >
              {Object.keys(INDIAN_STATES_COMPLIANCE).map((st) => (
                <option key={st} value={st} className="bg-[#141414] text-[#f5f2ed]">
                  {st} (Legal Age: {INDIAN_STATES_COMPLIANCE[st].minAge}+)
                </option>
              ))}
            </select>
          </div>

          {/* State Compliance Notice */}
          <div className="p-3 bg-[#141414] rounded-lg border border-[#C5A059]/15 text-xs text-[#c5c9d6] flex items-start gap-2.5">
            <span className="text-[#C5A059] mt-0.5">ℹ️</span>
            <div>
              <span className="text-[#f5f2ed] font-semibold">{selectedState} Policy: </span>
              {stateLegalInfo.note}
            </div>
          </div>

          {/* Birth Year / Age Selector */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-medium mb-1.5">
              Select Year of Birth
            </label>
            <select
              value={birthYear}
              onChange={(e) => {
                setBirthYear(e.target.value);
                setErrorMsg('');
              }}
              className="w-full bg-[#141414] border border-[#C5A059]/30 rounded-lg px-3.5 py-2.5 text-[#f5f2ed] text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
            >
              {Array.from({ length: 70 }, (_, i) => currentYear - 16 - i).map((yr) => (
                <option key={yr} value={yr.toString()} className="bg-[#141414] text-[#f5f2ed]">
                  {yr} (Age: {currentYear - yr} years old)
                </option>
              ))}
            </select>
          </div>

          {/* Checkbox agreement */}
          <label className="flex items-start gap-3 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-gray-600 bg-gray-900 text-[#C5A059] focus:ring-[#C5A059]"
            />
            <span className="text-xs text-[#9a9a9a] leading-normal select-none">
              I certify that I am at least <strong className="text-[#C5A059]">{minRequiredAge} years old</strong> in {selectedState} and agree to practice responsible drinking and adhere to terms of service.
            </span>
          </label>

          {/* Error message */}
          {errorMsg && (
            <div className="p-3 bg-red-950/40 border border-red-500/40 rounded-lg text-red-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-7 space-y-2.5">
          <button
            onClick={handleVerify}
            className="w-full py-3 px-6 bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.15em] rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#C5A059]/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-[#0a0a0a]" />
            Enter STSP Spirits India
          </button>
          <p className="text-[11px] text-[#717171]">
            Consumption of alcohol is injurious to health. Be safe — don't drink and drive.
          </p>
        </div>
      </div>
    </div>
  );
};
