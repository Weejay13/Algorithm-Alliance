import React, { useEffect, useState } from 'react';
import ProjectCard from './components/ProjectCard';
import DonationModal from './components/DonationModal';
import { fetchProjects, fetchRecentTransactions, initiateMpesaPayment } from './api';

function App() {
  const [projects, setProjects] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    try {
      const [projectsData, transactionsData] = await Promise.all([
        fetchProjects(),
        fetchRecentTransactions()
      ]);
      setProjects(projectsData);
      setRecentTransactions(transactionsData);
    } catch (error) {
      console.error("Failed to load data", error);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePayment = async (paymentData) => {
    try {
      const result = await initiateMpesaPayment(paymentData);

      // Simulate waiting for processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      setMessage(result.message);
      setSelectedProject(null);
      loadData();
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      alert("Payment failed");
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-green-900 via-green-800 to-transparent -z-10 opacity-10"></div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-16 text-center animate-fade-in">
          <div className="inline-block p-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-4">
            <div className="bg-white rounded-full px-4 py-1 text-xs font-bold tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">
              Secure Payments
            </div>
          </div>
          <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-900 to-emerald-800 tracking-tight mb-4">
            Harambee
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Empowering communities through collective giving. Join the movement and make a lasting impact today.
          </p>
        </header>

        {message && (
          <div className="fixed top-6 right-6 z-50 animate-fade-in">
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded shadow-2xl flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <p className="font-bold text-green-800">Success!</p>
                <p className="text-sm text-green-700">{message}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span className="w-8 h-1 bg-green-600 rounded-full block"></span>
                Active Projects
              </h2>
              <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
                {projects.length} Projects Live
              </span>
            </div>

            <div className="grid gap-6">
              {projects.map((project, idx) => (
                <div key={project.id} className="animate-fade-in" style={{ animationDelay: `${idx * 150}ms` }}>
                  <ProjectCard
                    project={project}
                    onDonate={setSelectedProject}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-10">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                <span className="w-8 h-1 bg-emerald-600 rounded-full block"></span>
                Transactions
              </h2>
              <div className="glass-panel rounded-2xl p-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
                {recentTransactions.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">
                    <p>No transactions yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentTransactions.map((t, i) => (
                      <div key={t.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/50 border border-transparent hover:border-green-100 transition-colors">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${t.status === 'SUCCESS' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                          {t.status === 'SUCCESS' ? '✓' : '...'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 truncate">
                            <span className="text-green-600 font-bold">+ {t.amount?.toLocaleString()}</span>
                          </p>
                          <p className="text-xs text-gray-500 truncate">{t.purpose}</p>
                          <p className="text-xs text-emerald-500 truncate mt-0.5">{t.mpesaReceiptNumber || 'Processing...'}</p>
                        </div>
                        <div className="text-xs text-gray-400 whitespace-nowrap">
                          {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {selectedProject && (
          <DonationModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSubmit={handlePayment}
          />
        )}
      </div>
    </div>
  );
}

export default App;
