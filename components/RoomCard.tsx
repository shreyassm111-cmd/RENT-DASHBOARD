'use client';

import { useState, useEffect } from 'react';

interface MonthlyPayment {
  month: string;
  monthShort: string;
  paid: boolean;
  amount?: number;
  date?: string;
}

interface RoomCardProps {
  roomNumber: string;
  renterName?: string;
  renterPhone?: string;
  type: string;
  monthlyRent?: number;
}

const MONTHS = [
  { full: 'January', short: 'Jan' },
  { full: 'February', short: 'Feb' },
  { full: 'March', short: 'Mar' },
  { full: 'April', short: 'Apr' },
  { full: 'May', short: 'May' },
  { full: 'June', short: 'Jun' },
  { full: 'July', short: 'Jul' },
  { full: 'August', short: 'Aug' },
  { full: 'September', short: 'Sep' },
  { full: 'October', short: 'Oct' },
  { full: 'November', short: 'Nov' },
  { full: 'December', short: 'Dec' },
];

export default function RoomCard({ roomNumber, renterName = '', renterPhone = '', type, monthlyRent = 10000 }: RoomCardProps) {
  const storageKey = `bhelari-${roomNumber}`;
  
  const [payments, setPayments] = useState<MonthlyPayment[]>([]);
  const [showForm, setShowForm] = useState<string | null>(null);
  const [editingPayment, setEditingPayment] = useState<string | null>(null);
  const [formData, setFormData] = useState({ amount: monthlyRent.toString(), date: '' });
  const [editingRenter, setEditingRenter] = useState(false);
  const [tempName, setTempName] = useState(renterName);
  const [tempPhone, setTempPhone] = useState(renterPhone);
  const [displayName, setDisplayName] = useState(renterName);
  const [displayPhone, setDisplayPhone] = useState(renterPhone);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(storageKey);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        setPayments(parsed.payments || MONTHS.map(m => ({ month: m.full, monthShort: m.short, paid: false })));
        setDisplayName(parsed.renterName || '');
        setDisplayPhone(parsed.renterPhone || '');
        setTempName(parsed.renterName || '');
        setTempPhone(parsed.renterPhone || '');
      } else {
        setPayments(MONTHS.map(m => ({ month: m.full, monthShort: m.short, paid: false })));
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setPayments(MONTHS.map(m => ({ month: m.full, monthShort: m.short, paid: false })));
    }
    setIsLoaded(true);
  }, [storageKey]);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        const dataToSave = {
          payments,
          renterName: displayName,
          renterPhone: displayPhone,
          updatedAt: new Date().toISOString(),
        };
        localStorage.setItem(storageKey, JSON.stringify(dataToSave));
      } catch (error) {
        console.error('Error saving data:', error);
      }
    }
  }, [payments, displayName, displayPhone, isLoaded, storageKey]);

  const handleTogglePayment = (index: number) => {
    const updated = [...payments];
    if (updated[index].paid) {
      updated[index].paid = false;
      updated[index].amount = undefined;
      updated[index].date = undefined;
    } else {
      setShowForm(updated[index].month);
      setFormData({ amount: monthlyRent.toString(), date: '' });
      return;
    }
    setPayments(updated);
  };

  const handleEditPayment = (monthName: string, amount?: number, date?: string) => {
    setEditingPayment(monthName);
    setFormData({ amount: amount?.toString() || monthlyRent.toString(), date: date || '' });
  };

  const handleSavePaymentEdit = (monthName: string) => {
    if (formData.amount && formData.date) {
      const updated = [...payments];
      const index = updated.findIndex(p => p.month === monthName);
      if (index >= 0) {
        updated[index].amount = parseFloat(formData.amount);
        updated[index].date = formData.date;
        setPayments(updated);
        setEditingPayment(null);
      }
    }
  };

  const handlePaymentSubmit = (monthName: string) => {
    if (formData.amount && formData.date) {
      const updated = [...payments];
      const index = updated.findIndex(p => p.month === monthName);
      if (index >= 0) {
        updated[index].paid = true;
        updated[index].amount = parseFloat(formData.amount);
        updated[index].date = formData.date;
        setPayments(updated);
        setShowForm(null);
        setFormData({ amount: monthlyRent.toString(), date: '' });
      }
    }
  };

  const totalCollected = payments
    .filter(p => p.paid)
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const paidCount = payments.filter(p => p.paid).length;

  const handleSaveRenter = () => {
    setDisplayName(tempName);
    setDisplayPhone(tempPhone);
    setEditingRenter(false);
  };

  if (!isLoaded) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-t-4 border-blue-500">
        <div className="animate-pulse flex gap-4">
          <div className="flex-1">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-t-4 border-blue-500 hover:shadow-lg transition-shadow duration-300">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6 pb-6 border-b border-gray-100">
        <div className="flex-1 w-full">
          <h3 className="text-2xl font-bold text-gray-800">{roomNumber}</h3>
          <p className="text-sm text-gray-500 font-medium mt-1">{type}</p>
          
          {editingRenter ? (
            <div className="mt-4 bg-blue-50 p-4 rounded-lg space-y-3 border-2 border-blue-300">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Renter Name</label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Enter renter name"
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={tempPhone}
                  onChange={(e) => setTempPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSaveRenter}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-bold transition"
                >
                  ✓ Save
                </button>
                <button
                  onClick={() => {
                    setTempName(displayName);
                    setTempPhone(displayPhone);
                    setEditingRenter(false);
                  }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 rounded-lg font-bold transition"
                >
                  ✕ Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-1 bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-800">👤 Renter:</span> {displayName || '—'}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-800">📱 Phone:</span> {displayPhone || '—'}
              </p>
              <button
                onClick={() => setEditingRenter(true)}
                className="mt-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition text-sm"
              >
                ✎ Edit Renter Info
              </button>
            </div>
          )}
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg min-w-fit">
          <p className="text-3xl font-bold text-blue-700">₹{totalCollected.toFixed(0)}</p>
          <p className="text-xs text-gray-600 font-medium mt-1">Total Collected</p>
          <p className="text-lg font-bold text-blue-600 mt-2">{paidCount}/12</p>
          <p className="text-xs text-gray-600">Months Paid</p>
        </div>
      </div>

      {/* Monthly Payment Grid */}
      <div>
        <h4 className="font-bold text-gray-800 mb-4 flex items-center">
          <span className="text-lg mr-2">📅</span>
          2026 Payment Schedule
        </h4>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {payments.map((payment, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <button
                onClick={() => handleTogglePayment(idx)}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-200 transform hover:scale-105 active:scale-95 text-sm ${
                  payment.paid
                    ? 'bg-gradient-to-br from-green-400 to-green-600 shadow-md hover:shadow-lg'
                    : 'bg-gradient-to-br from-red-400 to-red-600 shadow-md hover:shadow-lg'
                }`}
                title={payment.month}
              >
                {payment.monthShort}
              </button>
              
              {payment.paid && payment.date && (
                <div className="text-center mt-2">
                  {editingPayment === payment.month ? (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
                        <h5 className="text-xl font-bold text-gray-800 mb-2">Edit Payment</h5>
                        <p className="text-sm text-gray-600 mb-4">{payment.month}</p>
                        
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSavePaymentEdit(payment.month);
                          }}
                          className="space-y-4"
                        >
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Amount (₹)</label>
                            <input
                              type="number"
                              step="0.01"
                              value={formData.amount}
                              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                              required
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Date of Payment</label>
                            <input
                              type="date"
                              value={formData.date}
                              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                              required
                            />
                          </div>
                          
                          <div className="flex gap-3 pt-2">
                            <button
                              type="submit"
                              className="flex-1 bg-gradient-to-r from-green-400 to-green-600 text-white py-2 rounded-lg font-bold hover:shadow-lg transition-all duration-200"
                            >
                              ✓ Update
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPayment(null)}
                              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-400 transition-all duration-200"
                            >
                              ✕ Cancel
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs font-semibold text-gray-700">₹{payment.amount?.toFixed(0)}</p>
                      <p className="text-xs text-gray-500 mb-2">{payment.date}</p>
                      <button
                        onClick={() => handleEditPayment(payment.month, payment.amount, payment.date)}
                        className="w-full text-xs bg-blue-400 hover:bg-blue-500 text-white py-1 rounded font-semibold transition"
                      >
                        ✎ Edit
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Payment Modal */}
              {showForm === payment.month && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in">
                    <h5 className="text-xl font-bold text-gray-800 mb-2">
                      Record Payment
                    </h5>
                    <p className="text-sm text-gray-600 mb-4">
                      {payment.month} • {roomNumber}
                    </p>
                    
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handlePaymentSubmit(payment.month);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Amount (₹)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          value={formData.amount}
                          onChange={(e) =>
                            setFormData({ ...formData, amount: e.target.value })
                          }
                          placeholder="Enter amount"
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Date of Payment
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) =>
                            setFormData({ ...formData, date: e.target.value })
                          }
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                          required
                        />
                      </div>
                      
                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          className="flex-1 bg-gradient-to-r from-green-400 to-green-600 text-white py-2 rounded-lg font-bold hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                        >
                          ✓ Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowForm(null);
                            setFormData({ amount: monthlyRent.toString(), date: '' });
                          }}
                          className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-400 transition-all duration-200"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
