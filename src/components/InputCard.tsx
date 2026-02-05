import { InsuranceSpendInput } from '../logic/insuranceSpendCalculations';

interface InputCardProps { inputs: InsuranceSpendInput; setInputs: React.Dispatch<React.SetStateAction<InsuranceSpendInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Monthly Premiums</label>
                    <select value={inputs.monthlyPremiums} onChange={e => setInputs(prev => ({ ...prev, monthlyPremiums: e.target.value }))}>
                        <option value="low">Low ($150–$300/mo)</option>
                        <option value="moderate">Moderate ($300–$550/mo)</option>
                        <option value="average">Average ($500–$800/mo)</option>
                        <option value="high">High ($800–$1,200/mo)</option>
                        <option value="very-high">Very High ($1,200–$2,000/mo)</option>
                    </select>
                </div>
                <div className="input-group"><label>Deductible Level</label>
                    <select value={inputs.deductibleLevel} onChange={e => setInputs(prev => ({ ...prev, deductibleLevel: e.target.value }))}>
                        <option value="low">Low ($250–$500)</option>
                        <option value="moderate">Moderate ($500–$1,500)</option>
                        <option value="high">High ($1,500–$3,000)</option>
                        <option value="very-high">Very High ($3,000–$7,000)</option>
                    </select>
                </div>
                <div className="input-group"><label>Expected Claims</label>
                    <select value={inputs.expectedClaims} onChange={e => setInputs(prev => ({ ...prev, expectedClaims: e.target.value }))}>
                        <option value="none">None</option>
                        <option value="minor">Minor ($200–$800)</option>
                        <option value="moderate">Moderate ($800–$2,500)</option>
                        <option value="significant">Significant ($2,500–$6,000)</option>
                        <option value="major">Major ($6,000–$15,000)</option>
                    </select>
                </div>
                <div className="input-group"><label>Coverage Type</label>
                    <select value={inputs.coverageType} onChange={e => setInputs(prev => ({ ...prev, coverageType: e.target.value }))}>
                        <option value="basic">Basic</option>
                        <option value="standard">Standard</option>
                        <option value="comprehensive">Comprehensive</option>
                        <option value="premium">Premium</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
