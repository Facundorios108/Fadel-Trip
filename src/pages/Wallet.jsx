import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../components/BottomNavigation';

export default function Wallet() {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="bg-[#FFFFFF] font-display text-slate-900 overflow-x-hidden min-h-screen">
      <div className="relative min-h-screen pb-32">
        <header className="flex items-center justify-between p-6 pt-12">
          <div>
            <h1 className="font-header text-3xl font-bold tracking-tight text-slate-900">VoyageOS</h1>
            <p className="text-sm text-primary font-semibold">Wallet View</p>
          </div>
          <div className="size-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
            <span className="material-symbols-outlined text-slate-400">notifications</span>
          </div>
        </header>

        <section className="px-6 mt-4">
          <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight pb-6">Primary Passes</h2>
          <div className="relative h-[240px] mt-2">
            {/* Stack 3 - Back */}
            <div className="absolute inset-x-0 pass-stack-3 bg-white border border-slate-100 clean-shadow rounded-2xl p-6 h-48">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Car Rental</p>
                  <h3 className="text-lg font-bold text-slate-700">Hertz Gold</h3>
                </div>
              </div>
            </div>

            {/* Stack 2 - Middle */}
            <div className="absolute inset-x-0 pass-stack-2 bg-white border border-slate-100 clean-shadow rounded-2xl p-6 h-48">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Hotel Voucher</p>
                  <h3 className="text-lg font-bold text-slate-700">Grand Plaza Hotel</h3>
                </div>
                <span className="material-symbols-outlined text-primary/60">apartment</span>
              </div>
              <div className="mt-4 flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wide">Check-in</p>
                  <p className="font-semibold text-sm">Oct 24, 14:00</p>
                </div>
                <p className="text-sm font-bold text-primary">Room 402</p>
              </div>
            </div>

            {/* Stack 1 - Front (Active) */}
            <div className="absolute inset-x-0 pass-stack-1 bg-primary rounded-2xl p-6 h-48 shadow-xl shadow-primary/20">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/80 font-bold">Boarding Pass</p>
                  <h3 className="text-2xl font-bold text-white">Flight VX-204</h3>
                </div>
                <div className="bg-white/20 p-2 rounded-xl">
                  <span className="material-symbols-outlined text-white">flight_takeoff</span>
                </div>
              </div>
              <div className="mt-8 flex justify-between items-center border-t border-white/20 pt-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/70 uppercase font-bold">Gate</span>
                  <span className="text-xl font-bold text-white">B12</span>
                </div>
                <div className="h-8 w-px bg-white/20"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/70 uppercase font-bold">Seat</span>
                  <span className="text-xl font-bold text-white">14A</span>
                </div>
                <div className="h-8 w-px bg-white/20"></div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-white/70 uppercase font-bold">Status</span>
                  <span className="text-xs font-extrabold bg-white text-primary px-3 py-1 rounded-full uppercase tracking-tighter">On Time</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 mt-12">
          <div className="flex justify-between items-center pb-4">
            <h3 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">Document Vault</h3>
            <span className="text-xs text-primary font-bold">3 Files</span>
          </div>
          <div className="space-y-3">
            <div className="bg-white border border-slate-100 flex items-center p-4 rounded-2xl gap-4 clean-shadow">
              <div className="size-10 flex items-center justify-center bg-red-50 text-red-500 rounded-xl">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700">Travel Insurance.pdf</p>
                <p className="text-[10px] text-slate-400 font-medium">Added 2 days ago • 1.2 MB</p>
              </div>
              <button className="text-slate-300">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>

            <div className="bg-white border border-slate-100 flex items-center p-4 rounded-2xl gap-4 clean-shadow">
              <div className="size-10 flex items-center justify-center bg-emerald-50 text-emerald-500 rounded-xl">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700">Expense Tracker.xlsx</p>
                <p className="text-[10px] text-slate-400 font-medium">Added Today • 456 KB</p>
              </div>
              <button className="text-slate-300">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>

            <div className="bg-white border border-slate-100 flex items-center p-4 rounded-2xl gap-4 clean-shadow">
              <div className="size-10 flex items-center justify-center bg-blue-50 text-blue-500 rounded-xl">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700">Visa Approval.pdf</p>
                <p className="text-[10px] text-slate-400 font-medium">Added 1 week ago • 2.4 MB</p>
              </div>
              <button className="text-slate-300">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>

            <button className="w-full mt-4 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-100 rounded-2xl hover:border-primary/30 transition-colors group bg-slate-50/50">
              <div className="size-10 rounded-full bg-white flex items-center justify-center mb-2 shadow-sm border border-slate-100">
                <span className="material-symbols-outlined text-primary">add</span>
              </div>
              <span className="text-sm font-bold text-slate-700">Upload New Document</span>
              <span className="text-[10px] text-slate-400 font-medium">PDF, JPG, or XLSX up to 10MB</span>
            </button>
          </div>
        </section>

        {/* Bottom Navigation */}
        <BottomNavigation />
      </div>
    </div>
  );
}
