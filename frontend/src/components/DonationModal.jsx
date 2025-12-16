import React, { useState } from 'react';

const DonationModal = ({ project, onClose, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [purpose, setPurpose] = useState(project ? `Donation for ${project.name}` : 'General Donation');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate delay or wait for backend
    try {
      await onSubmit({
        amount: parseFloat(amount),
        phoneNumber: phone,
        purpose: purpose,
        projectId: project?.id
      });
    } catch (err) {
      // error handled in parent
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all animate-fade-in">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">M-Pesa Payment</h2>
            <p className="opacity-90">Secure Transaction Simulator</p>
          </div>
          {/* M-Pesa Decorative Circles */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 rounded-full border-4 border-white/20"></div>
          <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-24 h-24 rounded-full border-4 border-white/20"></div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">

          {isProcessing ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-green-200 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-green-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Processing...</h3>
              <p className="text-gray-500 text-center">Please check your phone for the STK Push.</p>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Purpose</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Donation"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (KES)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">KES</span>
                  <input
                    type="number"
                    required
                    className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all font-bold text-lg text-gray-800"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">M-Pesa Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07..."
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 shadow-lg hover:shadow-xl transition-all"
                >
                  Pay Now
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default DonationModal;
