// אישור תנאי השימוש לפני תשלום. כפתור התשלום נשאר חסום עד שהתיבה מסומנת.
export default function TermsConsent({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-2 text-sm text-gray-700 mb-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 w-4 h-4 shrink-0 cursor-pointer accent-[#1e5a8a]"
      />
      <span>
        קראתי ואני מסכים ל
        <a href="/hetel-hasbaha/terms/" target="_blank" className="text-[#1e5a8a] underline font-medium">תנאי השימוש</a>
      </span>
    </label>
  );
}
