import React, { useState, useMemo } from 'react';

type QuestionType = 'Number' | 'Multiple Choice' | 'Yes/No' | 'Text';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  weight: number;
}

export default function JobRequisitions() {
  const [view, setView] = useState<'dashboard' | 'new'>('dashboard');
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [testScore, setTestScore] = useState<number | null>(null);
  
  const [questions, setQuestions] = useState<Question[]>([
    { id: '1', text: 'How many years of experience do you have with React?', type: 'Number', weight: 40 },
    { id: '2', text: 'Have you built micro-frontend architectures before?', type: 'Yes/No', weight: 30 },
    { id: '3', text: 'What is your preferred state management library?', type: 'Multiple Choice', weight: 30 },
  ]);

  const totalWeight = useMemo(() => {
    return questions.reduce((sum, q) => sum + (Number(q.weight) || 0), 0);
  }, [questions]);

  const isWeightValid = totalWeight === 100;

  const handleAddQuestion = () => {
    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      text: '',
      type: 'Text',
      weight: 0,
    };
    setQuestions([...questions, newQuestion]);
  };

  const handleUpdateQuestion = (id: string, field: keyof Question, value: any) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleTestScoring = () => {
    // Mock AI logic to calculate score based on answers and weights
    let totalScore = 0;
    
    questions.forEach(q => {
      const answer = testAnswers[q.id];
      let questionScore = 0; // out of 100
      
      if (!answer) return;

      if (q.type === 'Number') {
        const num = parseInt(answer);
        if (num >= 5) questionScore = 100;
        else if (num >= 3) questionScore = 70;
        else if (num >= 1) questionScore = 40;
      } else if (q.type === 'Yes/No') {
        if (answer.toLowerCase() === 'yes') questionScore = 100;
      } else if (q.type === 'Multiple Choice') {
        if (answer.toLowerCase().includes('redux') || answer.toLowerCase().includes('zustand')) questionScore = 100;
        else questionScore = 50;
      } else if (q.type === 'Text') {
        // Mock AI semantic evaluation
        if (answer.length > 20) questionScore = 90;
        else if (answer.length > 5) questionScore = 50;
      }

      totalScore += (questionScore * (q.weight / 100));
    });

    setTestScore(Math.round(totalScore));
  };

  if (view === 'dashboard') {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-text-primary">Job Postings</h2>
            <p className="text-sm text-text-secondary mt-1">Manage active requisitions, drafts, and closed roles.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setView('new')}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">add</span> New Requisition
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm text-text-secondary font-medium">Active Roles</span>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Healthy</span>
            </div>
            <div className="text-3xl font-black text-text-primary">12</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm text-text-secondary font-medium">Total Applicants</span>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">+14%</span>
            </div>
            <div className="text-3xl font-black text-text-primary">1,248</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm text-text-secondary font-medium">Time to Fill</span>
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">Avg</span>
            </div>
            <div className="text-3xl font-black text-text-primary">24 Days</div>
          </div>
        </div>

        {/* AI Contextual Parsing Highlight */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm flex items-start gap-4">
          <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg shrink-0">
            <span className="material-symbols-outlined">psychology</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-indigo-900 text-lg">AI Contextual Parsing Active</h3>
            <p className="text-sm text-indigo-800 mt-1">
              Incoming resumes are being evaluated based on actual project impact and semantic relevance, ignoring keyword stuffing. Top candidates are automatically highlighted in the pipeline.
            </p>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex justify-between items-center bg-black/5">
            <h3 className="font-bold text-text-primary">Active Requisitions</h3>
            <div className="flex gap-2">
              <span className="material-symbols-outlined text-text-secondary cursor-pointer hover:text-text-primary">filter_list</span>
            </div>
          </div>
          <div className="flex flex-col">
            {/* Job 1 */}
            <div className="p-4 border-b border-border hover:bg-black/5 transition-colors flex justify-between items-center">
              <div>
                <h4 className="font-bold text-text-primary text-base">Senior AI Engineer</h4>
                <p className="text-xs text-text-secondary mt-1">REQ-2024-051 • Engineering • Remote (US) • <span className="text-amber-600 font-bold">Expires: Nov 30, 2024</span></p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-bold text-text-primary">45</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold">Applicants</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded border border-green-200">Published</span>
                <button className="text-text-secondary hover:text-primary transition-colors cursor-pointer">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            
            {/* Job 2 */}
            <div className="p-4 border-b border-border hover:bg-black/5 transition-colors flex justify-between items-center">
              <div>
                <h4 className="font-bold text-text-primary text-base">Product Marketing Manager</h4>
                <p className="text-xs text-text-secondary mt-1">REQ-2024-052 • Marketing • New York, NY • Expires: Dec 15</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-bold text-text-primary">112</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold">Applicants</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded border border-green-200">Published</span>
                <button className="text-text-secondary hover:text-primary transition-colors cursor-pointer">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Job 3 */}
            <div className="p-4 hover:bg-black/5 transition-colors flex justify-between items-center">
              <div>
                <h4 className="font-bold text-text-primary text-base">Data Scientist</h4>
                <p className="text-xs text-text-secondary mt-1">REQ-2024-053 • Data • San Francisco, CA • Expires: TBD</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-bold text-text-primary">--</p>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold">Applicants</p>
                </div>
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded border border-amber-200">Draft</span>
                <button 
                  onClick={() => setView('new')}
                  className="text-text-secondary hover:text-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined">edit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
            <span onClick={() => setView('dashboard')} className="hover:text-primary cursor-pointer">Job Postings</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-text-primary font-medium">New Post</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Senior Frontend Engineer</h2>
          <p className="text-sm text-text-secondary mt-1">REQ-2024-051 • Engineering Department</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('dashboard')}
            className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 cursor-pointer transition-colors"
          >
            Save Draft
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover cursor-pointer transition-colors"
          >
            Publish Requisition
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Job Attributes */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4">Job Attributes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Employment Type</label>
                <select className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary">
                  <option>Full-Time</option>
                  <option>Contract</option>
                  <option>Part-Time</option>
                  <option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Posting Type</label>
                <select className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary">
                  <option>Internal & External</option>
                  <option>Internal Only</option>
                  <option>External Only</option>
                  <option>Confidential Search</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Location</label>
                <select className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary">
                  <option>Remote (US)</option>
                  <option>San Francisco, CA (Hybrid)</option>
                  <option>New York, NY (On-site)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Job Expiry Date</label>
                <input type="date" defaultValue="2024-11-30" className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary" />
              </div>
            </div>
          </div>

          {/* AI Assistant */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 flex items-start gap-4 shadow-sm">
            <div className="bg-indigo-600 text-white p-2 rounded-lg shrink-0 mt-1">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <div className="flex-1">
              <h3 className="text-indigo-900 font-bold text-lg">AI Assistant: Draft Job Description</h3>
              <p className="text-indigo-800 text-sm mt-1">
                I've identified skill gaps in your React architecture and System Design. I can generate a tailored description to attract experts in these areas.
              </p>
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer shrink-0">
              Generate Draft
            </button>
          </div>

          {/* Job Content */}
          <div className="bg-surface border border-border rounded-xl shadow-sm flex flex-col">
            <div className="p-4 border-b border-border flex justify-between items-center bg-black/5 rounded-t-xl">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-text-secondary">description</span>
                <h3 className="font-bold text-text-primary">Job Content</h3>
              </div>
              <div className="flex gap-2 text-text-secondary">
                <button className="hover:text-text-primary cursor-pointer"><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
                <button className="hover:text-text-primary cursor-pointer"><span className="material-symbols-outlined text-[18px]">format_italic</span></button>
                <button className="hover:text-text-primary cursor-pointer"><span className="material-symbols-outlined text-[18px]">format_list_bulleted</span></button>
                <button className="hover:text-text-primary cursor-pointer"><span className="material-symbols-outlined text-[18px]">undo</span></button>
              </div>
            </div>
            <div className="p-6 flex flex-col gap-6">
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">About the Role</h4>
                <p className="text-sm text-text-primary leading-relaxed">
                  As a Senior Frontend Engineer, you will be a key driver of our UI strategy, focusing on performance, scalability, and developer experience. You'll work closely with product and design to build a world-class interface using React and Tailwind CSS.
                </p>
              </div>
              <div className="border-t border-border pt-6">
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Requirements</h4>
                <ul className="list-disc list-inside text-sm text-text-primary leading-relaxed space-y-1">
                  <li>5+ years of experience with modern Javascript frameworks.</li>
                  <li>Deep understanding of React hooks and state management.</li>
                  <li>Experience with micro-frontend architectures.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Screening Questions & Scoring */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">quiz</span>
                <h3 className="font-bold text-text-primary">Screening Questions & AI Scoring</h3>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    setTestScore(null);
                    setTestAnswers({});
                    setIsTestModalOpen(true);
                  }}
                  disabled={!isWeightValid}
                  className="text-indigo-600 text-sm font-bold hover:underline cursor-pointer flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-[16px]">science</span> Test AI Scoring
                </button>
                <button 
                  onClick={handleAddQuestion}
                  className="text-primary text-sm font-bold hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">add</span> Add Question
                </button>
              </div>
            </div>
            <p className="text-xs text-text-secondary mb-4">Define questions to automatically calculate an overall candidate score. AI will evaluate text answers based on semantic relevance.</p>
            
            <div className="flex flex-col gap-3">
              {questions.map((q, index) => (
                <div key={q.id} className="border border-border rounded-lg p-4 bg-black/5 flex items-start gap-4">
                  <span className="material-symbols-outlined text-text-secondary cursor-grab mt-1">drag_indicator</span>
                  <div className="flex-1">
                    <input 
                      type="text" 
                      value={q.text} 
                      onChange={(e) => handleUpdateQuestion(q.id, 'text', e.target.value)}
                      placeholder="Enter your question here..."
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none text-sm font-bold text-text-primary pb-1 mb-2" 
                    />
                    <div className="flex items-center gap-4 text-xs">
                      <label className="flex items-center gap-1 text-text-secondary">
                        Type: 
                        <select 
                          value={q.type}
                          onChange={(e) => handleUpdateQuestion(q.id, 'type', e.target.value as QuestionType)}
                          className="bg-transparent border border-border rounded px-1 py-0.5 outline-none"
                        >
                          <option value="Number">Number</option>
                          <option value="Multiple Choice">Multiple Choice</option>
                          <option value="Yes/No">Yes/No</option>
                          <option value="Text">Text</option>
                        </select>
                      </label>
                      <label className="flex items-center gap-1 text-text-secondary">
                        Weight: 
                        <input 
                          type="number" 
                          value={q.weight} 
                          onChange={(e) => handleUpdateQuestion(q.id, 'weight', parseInt(e.target.value) || 0)}
                          className="w-16 bg-transparent border border-border rounded px-2 py-0.5 outline-none text-center" 
                        /> %
                      </label>
                      {q.type === 'Text' && (
                        <span className="flex items-center gap-1 text-indigo-600 font-medium bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                          <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Evaluated
                        </span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="text-text-secondary hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-sm">
              <span className="text-text-secondary font-medium">Total Weight</span>
              <span className={`font-bold ${isWeightValid ? 'text-green-600' : 'text-red-500'}`}>
                {totalWeight}% {isWeightValid ? '(Valid)' : '(Must equal 100%)'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Posting Hub */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">hub</span>
              <h3 className="font-bold text-text-primary">Posting Hub</h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="border border-border rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><span className="material-symbols-outlined">work</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">LinkedIn</h4>
                    <p className="text-xs text-text-secondary">Global Reach</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="border border-border rounded-lg p-4 flex items-center justify-between opacity-60">
                <div className="flex items-center gap-3">
                  <div className="bg-black/5 text-text-secondary p-2 rounded-lg"><span className="material-symbols-outlined">search</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Indeed</h4>
                    <p className="text-xs text-text-secondary">Premium Board</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-border rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="border border-border rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 text-purple-600 p-2 rounded-lg"><span className="material-symbols-outlined">domain</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Internal Portal</h4>
                    <p className="text-xs text-text-secondary">Company Careers</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="border border-dashed border-border rounded-lg p-4 flex items-center justify-center gap-2 text-text-secondary hover:text-primary hover:border-primary cursor-pointer transition-colors">
                <span className="material-symbols-outlined">add</span>
                <span className="font-bold text-sm">Add Board</span>
              </div>
            </div>
          </div>

          {/* Success Prediction */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary">trending_up</span>
              <h3 className="font-bold text-text-primary">Success Prediction</h3>
            </div>
            <p className="text-xs text-text-secondary mb-6">Based on market demand for "Frontend" in your region.</p>
            
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="relative size-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-border" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-primary" strokeDasharray="82, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black text-text-primary">82%</span>
                  <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Score</span>
                </div>
              </div>
              <h4 className="font-bold text-green-600 mt-4 text-sm">High Success Chance</h4>
              <p className="text-xs text-text-secondary mt-1">Expected 45+ qualified leads within 14 days.</p>
            </div>
          </div>

          {/* Hiring Team */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">group</span>
              <h3 className="font-bold text-text-primary">Hiring Team</h3>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-black/10"></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Sarah Chen</h4>
                    <p className="text-xs text-text-secondary">Hiring Manager</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-text-secondary text-[18px]">mail</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-black/10"></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Mark Thompson</h4>
                    <p className="text-xs text-text-secondary">Recruiter</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-text-secondary text-[18px]">mail</span>
              </div>
              <button className="w-full py-2 border border-dashed border-border rounded-lg text-sm font-bold text-text-secondary hover:text-primary hover:border-primary transition-colors cursor-pointer mt-2">
                + Add Collaborator
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Test AI Scoring Modal */}
      {isTestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface border border-border rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-border flex justify-between items-center bg-black/5">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-600">science</span>
                <h3 className="font-bold text-text-primary">Test AI Scoring Logic</h3>
              </div>
              <button 
                onClick={() => setIsTestModalOpen(false)}
                className="text-text-secondary hover:text-text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 flex flex-col gap-6">
              <p className="text-sm text-text-secondary">
                Simulate a candidate's responses to see how the AI calculates their overall score based on your defined weights.
              </p>

              <div className="flex flex-col gap-4">
                {questions.map((q) => (
                  <div key={q.id} className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-text-primary">
                      {q.text} <span className="text-text-secondary font-normal ml-1">({q.weight}%)</span>
                    </label>
                    {q.type === 'Number' && (
                      <input 
                        type="number" 
                        placeholder="e.g., 5"
                        value={testAnswers[q.id] || ''}
                        onChange={(e) => setTestAnswers({...testAnswers, [q.id]: e.target.value})}
                        className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
                      />
                    )}
                    {q.type === 'Yes/No' && (
                      <select 
                        value={testAnswers[q.id] || ''}
                        onChange={(e) => setTestAnswers({...testAnswers, [q.id]: e.target.value})}
                        className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    )}
                    {q.type === 'Multiple Choice' && (
                      <input 
                        type="text" 
                        placeholder="e.g., Redux, Zustand, Context API"
                        value={testAnswers[q.id] || ''}
                        onChange={(e) => setTestAnswers({...testAnswers, [q.id]: e.target.value})}
                        className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
                      />
                    )}
                    {q.type === 'Text' && (
                      <textarea 
                        placeholder="Candidate's open-ended response..."
                        value={testAnswers[q.id] || ''}
                        onChange={(e) => setTestAnswers({...testAnswers, [q.id]: e.target.value})}
                        className="w-full bg-black/5 border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary min-h-[80px]"
                      />
                    )}
                  </div>
                ))}
              </div>

              {testScore !== null && (
                <div className="mt-4 p-6 bg-indigo-50 border border-indigo-200 rounded-xl flex flex-col items-center justify-center text-center">
                  <span className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-2">Calculated Candidate Score</span>
                  <div className="text-5xl font-black text-indigo-600">{testScore}<span className="text-2xl text-indigo-400">/100</span></div>
                  <p className="text-xs text-indigo-800 mt-2 max-w-md">
                    The AI evaluated the text responses for semantic relevance and combined them with the objective answers using your specified weights.
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-border bg-black/5 flex justify-end gap-3">
              <button 
                onClick={() => setIsTestModalOpen(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/10 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button 
                onClick={handleTestScoring}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span> Calculate Score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
