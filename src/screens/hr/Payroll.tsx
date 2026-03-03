import React, { useState } from 'react';

export default function Payroll() {
  const [currency, setCurrency] = useState('USD');
  const [region, setRegion] = useState('US');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Payroll Management</h2>
          <p className="text-sm text-text-secondary mt-1">AI-powered payroll processing, tax compliance, and anomaly detection.</p>
        </div>
        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-2 mr-4 border-r border-border pr-4">
            <select 
              value={region} 
              onChange={(e) => setRegion(e.target.value)}
              className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-bold text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="US">🇺🇸 United States</option>
              <option value="IN">🇮🇳 India</option>
              <option value="UK">🇬🇧 United Kingdom</option>
              <option value="GLOBAL">🌍 Global View</option>
            </select>
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-bold text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="GBP">GBP (£)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span> Export Register
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">play_arrow</span> Run Payroll
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Next Run</span>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">In 3 Days</span>
          </div>
          <div className="text-3xl font-black text-text-primary">Oct 31</div>
          <div className="text-xs text-text-secondary mt-1">Bi-weekly cycle</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Est. Total Payout</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">+1.2%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">{formatCurrency(1420000)}</div>
          <div className="text-xs text-text-secondary mt-1">vs. last cycle ({formatCurrency(1400000)})</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Tax Liabilities</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">Calculated</span>
          </div>
          <div className="text-3xl font-black text-text-primary">{formatCurrency(385000)}</div>
          <div className="text-xs text-text-secondary mt-1">Federal, State, Local</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Anomalies Detected</span>
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">Action Req.</span>
          </div>
          <div className="text-3xl font-black text-red-600">2</div>
          <div className="text-xs text-text-secondary mt-1">AI pre-run scan</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Anomaly Detection */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-purple-600">auto_awesome</span>
              <h3 className="font-bold text-purple-900 text-lg">AI Pre-Run Scan Results</h3>
            </div>
            <p className="text-sm text-purple-800 mb-6">
              The AI engine has scanned the upcoming payroll run against historical data, employee contracts, and tax regulations. 2 anomalies require your attention before processing.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* Anomaly 1 */}
              <div className="bg-white border border-purple-200 rounded-lg p-4 shadow-sm flex items-start gap-4">
                <div className="bg-red-100 text-red-600 p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined">warning</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-text-primary text-sm">Unusual Overtime Spike</h4>
                    <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded">High Severity</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1 mb-3">
                    Employee <span className="font-bold text-text-primary">Sarah Jenkins (Engineering)</span> logged 45 hours of overtime this cycle, which is 300% above her historical average.
                  </p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded text-xs font-bold hover:bg-purple-200 transition-colors cursor-pointer">
                      Review Timesheet
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                      Approve Override
                    </button>
                  </div>
                </div>
              </div>

              {/* Anomaly 2 */}
              <div className="bg-white border border-purple-200 rounded-lg p-4 shadow-sm flex items-start gap-4">
                <div className="bg-amber-100 text-amber-600 p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined">info</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-text-primary text-sm">Missing State Tax Form</h4>
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">Medium Severity</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1 mb-3">
                    New hire <span className="font-bold text-text-primary">Alex Rivera</span> moved to California but has not submitted the updated DE-4 form. AI suggests withholding at the highest single rate.
                  </p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded text-xs font-bold hover:bg-purple-200 transition-colors cursor-pointer">
                      Send Reminder
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                      Apply Default Rate
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Predictive Tax-Saving Recommendations */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-indigo-600">lightbulb</span>
              <h3 className="font-bold text-indigo-900 text-lg">Predictive Tax-Saving Recommendations</h3>
            </div>
            <p className="text-sm text-indigo-800 mb-4">
              AI has analyzed employee compensation and identified opportunities for tax optimization. These recommendations can be sent to employees.
            </p>
            <div className="bg-white border border-indigo-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">401(k) Contribution Adjustment</h4>
                  <p className="text-xs text-text-secondary mt-1">14 employees are near a tax bracket threshold. Increasing 401(k) contributions by 1-2% could lower their effective tax rate.</p>
                </div>
                <button className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-200 transition-colors cursor-pointer shrink-0">
                  Notify Employees
                </button>
              </div>
              <div className="border-t border-indigo-100 pt-3 flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">FSA/HSA Utilization</h4>
                  <p className="text-xs text-text-secondary mt-1">32 employees have not maximized their pre-tax health savings accounts based on their typical medical expense profiles.</p>
                </div>
                <button className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-200 transition-colors cursor-pointer shrink-0">
                  Send Campaign
                </button>
              </div>
            </div>
          </div>

          {/* Payroll Breakdown */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-6">Estimated Breakdown</h3>
            <div className="flex flex-col gap-6">
              {/* Chart Placeholder */}
              <div className="w-full h-4 bg-black/5 rounded-full overflow-hidden flex">
                <div className="bg-primary h-full" style={{ width: '65%' }} title="Base Salary"></div>
                <div className="bg-blue-400 h-full" style={{ width: '15%' }} title="Bonuses/Commissions"></div>
                <div className="bg-amber-400 h-full" style={{ width: '12%' }} title="Taxes"></div>
                <div className="bg-green-400 h-full" style={{ width: '8%' }} title="Benefits"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-primary"></span>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider font-bold">Base Salary</p>
                    <p className="font-bold text-text-primary">$923k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-blue-400"></span>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider font-bold">Bonuses</p>
                    <p className="font-bold text-text-primary">$213k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-amber-400"></span>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider font-bold">Taxes</p>
                    <p className="font-bold text-text-primary">$170k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-green-400"></span>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider font-bold">Benefits</p>
                    <p className="font-bold text-text-primary">$114k</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Compliance & Actions */}
        <div className="flex flex-col gap-6">
          {/* Tax Compliance Status */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-green-600">verified_user</span>
              <h3 className="font-bold text-text-primary">Tax Compliance ({region})</h3>
            </div>
            
            {region === 'US' && (
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Federal Tax (941)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: Nov 15</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Ready</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">State Withholding (CA)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: Nov 20</p>
                  </div>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Pending Review</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Unemployment (FUTA)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: Jan 31</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Ready</span>
                </div>
              </div>
            )}

            {region === 'IN' && (
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">TDS (Tax Deducted at Source)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: 7th of next month</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Ready</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Provident Fund (PF)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: 15th of next month</p>
                  </div>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Pending Review</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Professional Tax (PT)</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: Varies by State</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Ready</span>
                </div>
              </div>
            )}

            {region !== 'US' && region !== 'IN' && (
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">National Tax Authority</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: End of month</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Ready</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Social Security Contributions</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Due: 15th of next month</p>
                  </div>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Pending Review</span>
                </div>
              </div>
            )}

            <button className="w-full mt-6 py-2 border border-border rounded-lg text-sm font-bold text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors cursor-pointer">
              View Tax Filings
            </button>
          </div>

          {/* Recent Runs */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4">Recent Runs</h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center p-3 border border-border rounded-lg hover:bg-black/5 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Oct 15 Cycle</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Processed successfully</p>
                </div>
                <span className="font-bold text-text-primary">$1.40M</span>
              </div>
              <div className="flex justify-between items-center p-3 border border-border rounded-lg hover:bg-black/5 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Sep 30 Cycle</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Processed successfully</p>
                </div>
                <span className="font-bold text-text-primary">$1.38M</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
