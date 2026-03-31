export default function RiskDisclaimerCallout({ children }) {
  return (
    <div className="rounded-2xl border border-line bg-mint/40 p-5 text-sm text-muted">
      <strong className="text-ink">Aviso de riesgo:</strong> {children}
    </div>
  );
}
