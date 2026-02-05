import { InsuranceSpendResult } from '../logic/insuranceSpendCalculations';
interface ResultsPanelProps { result: InsuranceSpendResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Annual Insurance Spend</h2>
            <div className="hero-number">{fmt(result.annualSpendLow)} – {fmt(result.annualSpendHigh)}</div>
            <div className="hero-label">Total estimated annual insurance spending</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.premiumTotalLow)} – {fmt(result.premiumTotalHigh)}</div><div className="stat-label">Annual Premiums</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.outOfPocketLow)}</div><div className="stat-label">Out-of-Pocket (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.outOfPocketHigh)}</div><div className="stat-label">Out-of-Pocket (High)</div></div>
            </div>
        </div>
    );
}
