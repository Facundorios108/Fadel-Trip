import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../components/BottomNavigation';

export default function MapView() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('map');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light topographic-bg">
      {/* Interactive Map Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIXdY5LeERnBrtxk5W_CwWpvbTEPX0TBAje7RoEGQJZXz9gWy8IEh0VcGbqNZ54JpOWlToKR5LRc-kKd_xyGThNrKWiFYjfyrYbJNVcFmJBDaTJ1rgI0StwvKl_VKH5O2XEl45wUCyQ_H4KjerQcbXFP4v5B4NXK3gf9Yw1Gy3MVnE5tipP1W2iMP6o8JAf_4FIe7kqLtCehkZXW-xDNH7JqIzWCAUayt6QEmAIIaPST69nLUV7LS8hgbuW0yWIooOb6c577PUPHM")'}}
        >
          {/* Map Markers */}
          {/* Marker 1: Airport */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 group">
            <div className="relative flex flex-col items-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-white shadow-lg border-4 border-white transition-transform group-hover:scale-110">
                <span className="material-symbols-outlined text-2xl">flight_takeoff</span>
              </div>
              <div className="w-1 h-3 bg-white shadow-sm"></div>
            </div>
          </div>
          
          {/* Marker 2: TeamLabs (Active) */}
          <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 group">
            <div className="relative flex flex-col items-center">
              <div className="absolute -inset-2 rounded-full bg-green-400 opacity-20 animate-ping"></div>
              <div className="flex size-14 items-center justify-center rounded-full bg-[#4ade80] text-white shadow-xl border-4 border-white z-10 transition-transform group-hover:scale-110">
                <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
              <div className="w-1.5 h-4 bg-white shadow-sm z-10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Header Area */}
      <div className="relative z-20 flex flex-col w-full">
        {/* Top App Bar */}
        <div className="flex items-center px-4 pt-4 pb-2 justify-between">
          <div 
            className="size-12 flex items-center justify-center glass-card rounded-full cursor-pointer"
            onClick={() => navigate('/dashboard')}
          >
            <span className="material-symbols-outlined text-slate-900">arrow_back</span>
          </div>
          <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">VoyageOS</h2>
          <div className="size-12 flex items-center justify-center glass-card rounded-full cursor-pointer">
            <span className="material-symbols-outlined text-slate-900">account_circle</span>
          </div>
        </div>

        {/* Segmented Buttons (Timeline/Map Toggle) */}
        <div className="flex justify-center px-4 py-3">
          <div className="flex h-12 w-full max-w-xs items-center justify-center rounded-full glass-card p-1 shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 topographic-bg opacity-5"></div>
            <label 
              className={`relative z-10 flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-semibold leading-normal transition-all ${
                activeView === 'timeline' ? 'bg-primary shadow-md text-white' : 'text-[#60798a]'
              }`}
              onClick={() => navigate('/timeline')}
            >
              <span className="truncate">Timeline</span>
            </label>
            <label 
              className={`relative z-10 flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-semibold leading-normal transition-all ${
                activeView === 'map' ? 'bg-primary shadow-md text-white' : 'text-[#60798a]'
              }`}
            >
              <span className="truncate">Map</span>
            </label>
          </div>
        </div>
      </div>

      {/* Search Bar Overlay */}
      <div className="relative z-20 px-4">
        <div className="flex w-full max-w-md mx-auto items-stretch rounded-full h-12 glass-card shadow-lg overflow-hidden">
          <div className="text-[#60798a] flex items-center justify-center pl-4">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input 
            className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-slate-900 placeholder:text-[#60798a] px-4 text-base font-normal" 
            placeholder="Search activities or places"
          />
        </div>
      </div>

      {/* Bottom UI Area */}
      <div className="mt-auto relative z-20 flex flex-col gap-4">
        {/* Map Controls */}
        <div className="flex flex-col items-end gap-3 px-4">
          <div className="flex flex-col glass-card rounded-full shadow-lg overflow-hidden">
            <button className="flex size-12 items-center justify-center hover:bg-black/5 border-b border-gray-200">
              <span className="material-symbols-outlined">add</span>
            </button>
            <button className="flex size-12 items-center justify-center hover:bg-black/5">
              <span className="material-symbols-outlined">remove</span>
            </button>
          </div>
          <button className="flex size-12 items-center justify-center rounded-full glass-card shadow-lg">
            <span className="material-symbols-outlined text-primary">near_me</span>
          </button>
        </div>

        {/* Activity Carousel */}
        <div className="flex overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex items-stretch px-4 gap-4">
            {/* Card 1 */}
            <div className="flex flex-row items-center p-3 gap-4 glass-card rounded-xl min-w-[280px] shadow-lg border-2 border-transparent">
              <div 
                className="size-20 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAQSIGPwzD_u4ZKZMvWSZ7jd3PTL2R9uR9mqeSZTGex-OVq7gt-5eKbJiMw01EAuYNplSDm34tKkCvjtY8wixpeuBQpeMGkAYOnkA6PLfAGqDBLENZ2jRHciHEXkbz-_0zMAl3KRAbbFVmarDXVuqpco8mhYNBayCZdZBtIo7mO0KN_nP5bSDVYCL48qR_lX8tB1D-Set4EhqxiqQSCU9Lt778Bw1TroAyuuedxcKUTXb7y8dxUS3a6vCJ8V2b5NaYtS-Hm-86lX8")'}}
              ></div>
              <div className="flex flex-col">
                <p className="text-slate-900 text-base font-bold leading-tight">Narita Airport</p>
                <p className="text-[#60798a] text-sm font-medium">10:00 AM</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-primary text-xs">flight</span>
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Arrival</span>
                </div>
              </div>
            </div>

            {/* Card 2 (Active/Selected) */}
            <div className="flex flex-row items-center p-3 gap-4 glass-card rounded-xl min-w-[280px] shadow-xl border-2 border-primary ring-4 ring-primary/10 relative overflow-hidden">
              <div className="absolute inset-0 topographic-bg opacity-5 pointer-events-none"></div>
              <div 
                className="size-20 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBUkl0veSGicF9jtJU98lrZvpp316KZh__7DYT_8XlDbkT32rJglvfWnwFvauRPMMcgcWi-b--TZeNlI733t9BtEj7Pk-B_Wg198Y-po0wtQ9OuFCgFdVFyUx9TconWkW6Ej3p9GmAlmLbH45IAB-LDBMz3m5AJnm5HVa__Y7dRhHdOE08Ceh3aCBxd4nl8GXlaLUMStkxng3fFCndxWGEtd1OZd3SHsejerDh8Rtylq44SUEe9HOt6-mLSQaWrqZpdC1HMnbVJ_c0")'}}
              ></div>
              <div className="flex flex-col">
                <p className="text-slate-900 text-base font-bold leading-tight">TeamLabs Planets</p>
                <p className="text-[#60798a] text-sm font-medium">02:00 PM</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-green-500 text-xs">auto_awesome</span>
                  <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Next Stop</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-row items-center p-3 gap-4 glass-card rounded-xl min-w-[280px] shadow-lg border-2 border-transparent">
              <div 
                className="size-20 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCa4o8yjrJ9z1bJNxhWEgxhjnLO68jYbHlTJRf8sqtbMqm-cchS7Pmq-x5x_5WYADevboKLhgC91d6Bba1Xel4fqp0Y8VIQHWwbvE1UObWsn3u4Z_vMqI7jMiENtRFZwsEnvAI-VB5xYluX4BLFmRuX0OcRVCFjw09w5EYmAjD-IMBn9ye7W74qfCOFiTNr7Pvcj0JuQqtXmkeUQvSkVIG8kH9ripSovSqpt5N0tVcFpeioYAV5nw9expk1SXwn08zu2gUGWi1VDiA")'}}
              ></div>
              <div className="flex flex-col">
                <p className="text-slate-900 text-base font-bold leading-tight">Shinjuku Gyoen</p>
                <p className="text-[#60798a] text-sm font-medium">04:30 PM</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-gray-400 text-xs">park</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Evening</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAB Button */}
        <div className="flex justify-end px-6 pb-8">
          <button className="flex size-14 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-[#4ade80] text-white shadow-2xl transition-transform active:scale-90">
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* iOS Home Indicator Spacing */}
      <div className="h-5 bg-transparent"></div>
    </div>
  );
}
