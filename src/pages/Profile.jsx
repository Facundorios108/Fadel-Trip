import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../components/BottomNavigation';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark font-display text-white min-h-screen tropical-bg relative overflow-x-hidden">
      <div className="reef-pattern"></div>
      <div className="relative z-10">
        {/* Sticky Header */}
        <div className="sticky top-0 z-50 bg-[#01161B]/40 backdrop-blur-lg border-b border-white/5">
          <div className="flex items-center p-4 justify-between max-w-md mx-auto">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5">
              <span className="material-symbols-outlined text-xl text-ocean-aqua">settings</span>
            </div>
            <h2 className="font-header text-lg font-bold tracking-tight text-center text-white">VoyageOS</h2>
            <div className="flex size-10 items-center justify-end">
              <button className="flex items-center justify-center rounded-full bg-white/5 size-10">
                <span className="material-symbols-outlined text-xl text-ocean-aqua">share</span>
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-md mx-auto pb-32">
          {/* Profile Section */}
          <div className="flex p-6 flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Progress Rings */}
              <svg className="absolute size-44 -rotate-90">
                <circle className="text-white/10" cx="88" cy="88" fill="transparent" r="82" stroke="currentColor" strokeWidth="4"></circle>
                <circle className="text-primary profile-ring" cx="88" cy="88" fill="transparent" r="82" stroke="currentColor" strokeDasharray="515" strokeDashoffset="150" strokeLinecap="round" strokeWidth="4"></circle>
                <circle className="text-white/5" cx="88" cy="88" fill="transparent" r="74" stroke="currentColor" strokeWidth="3"></circle>
                <circle className="text-secondary" cx="88" cy="88" fill="transparent" r="74" stroke="currentColor" strokeDasharray="465" strokeDashoffset="220" strokeLinecap="round" strokeWidth="3"></circle>
              </svg>
              <div 
                className="relative bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32 border-4 border-[#01161B] shadow-2xl" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxeViWuW95i8KIKYR7aCNFzSs5Mf9hmnUMkYwz_2gdDO5li3mYqigEOHTuZelLLx1di_GLCeXXWCyyr8IeKgR24qXJoKl-LfbPFTWYCHvK9FMvg4aadficGL5eZwyHoqQR9SU_12VlCcJ3Gtp1Ycse5NhgsBMHu8P29LbVrumCD7DV0zZtDmB6Frec_BYaDCEQWJ16Jh9_B_qagC8fvo_TvYn75jeGzlYTTPXn0kZpIQqhMWjE8AOjUc0DIFSdNopi6xR7WB5mAws")'}}
              ></div>
            </div>
            <div className="mt-6 flex flex-col items-center gap-1 text-center">
              <h1 className="font-header text-3xl font-bold tracking-tight text-white">Alex Harrison</h1>
              <div className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30 uppercase tracking-widest">Level 24 Explorer</span>
              </div>
              <p className="text-ocean-aqua/70 text-sm mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                New York, NY
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 px-4 py-2">
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-4 card-glass">
              <span className="material-symbols-outlined text-secondary mb-1" style={{fontVariationSettings: "'FILL' 1"}}>public</span>
              <p className="text-ocean-aqua/60 text-[10px] uppercase font-bold tracking-widest">Countries</p>
              <p className="font-stats text-2xl font-bold leading-none text-white">24</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-4 card-glass">
              <span className="material-symbols-outlined text-secondary mb-1" style={{fontVariationSettings: "'FILL' 1"}}>flight_takeoff</span>
              <p className="text-ocean-aqua/60 text-[10px] uppercase font-bold tracking-widest">Total Miles</p>
              <p className="font-stats text-2xl font-bold leading-none text-white">42.5k</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-4 card-glass">
              <span className="material-symbols-outlined text-secondary mb-1" style={{fontVariationSettings: "'FILL' 1"}}>confirmation_number</span>
              <p className="text-ocean-aqua/60 text-[10px] uppercase font-bold tracking-widest">Stamps</p>
              <p className="font-stats text-2xl font-bold leading-none text-white">86</p>
            </div>
          </div>

          {/* Badge Collection */}
          <div>
            <div className="flex items-center justify-between px-4 pt-8 pb-4">
              <h3 className="font-header text-xl font-bold text-white">Badge Collection</h3>
              <button className="text-secondary text-sm font-bold">View All</button>
            </div>
            <div className="grid grid-cols-3 gap-3 px-4">
              <div className="flex flex-col items-center gap-3 rounded-xl card-glass p-4 text-center">
                <div className="bg-primary/10 flex items-center justify-center aspect-square rounded-full w-12 border border-primary/20 shadow-[0_0_15px_rgba(255,127,80,0.15)]">
                  <span className="material-symbols-outlined text-primary text-2xl">cloud</span>
                </div>
                <div>
                  <h4 className="font-header text-sm font-bold">Cloud Chaser</h4>
                  <p className="text-ocean-aqua/50 text-[10px]">10+ Flights</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-xl card-glass p-4 text-center">
                <div className="bg-secondary/10 flex items-center justify-center aspect-square rounded-full w-12 border border-secondary/20 shadow-[0_0_15px_rgba(50,205,50,0.15)]">
                  <span className="material-symbols-outlined text-secondary text-2xl">apartment</span>
                </div>
                <div>
                  <h4 className="font-header text-sm font-bold">Urban Scout</h4>
                  <p className="text-ocean-aqua/50 text-[10px]">50+ Cities</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-xl card-glass p-4 text-center opacity-40 grayscale">
                <div className="bg-white/10 flex items-center justify-center aspect-square rounded-full w-12 border border-white/20">
                  <span className="material-symbols-outlined text-white/50 text-2xl">forest</span>
                </div>
                <div>
                  <h4 className="font-header text-sm font-bold">Trailblazer</h4>
                  <p className="text-ocean-aqua/50 text-[10px]">Locked</p>
                </div>
              </div>
            </div>
          </div>

          {/* Past Trips */}
          <div>
            <div className="flex items-center justify-between px-4 pt-8 pb-4">
              <h3 className="font-header text-xl font-bold text-white">Past Trips</h3>
              <span className="material-symbols-outlined text-ocean-aqua/50">filter_list</span>
            </div>
            <div className="space-y-4 px-4">
              <div className="group relative overflow-hidden rounded-xl bg-white/5 border border-white/10">
                <div className="flex h-24">
                  <div 
                    className="w-1/3 h-full bg-cover bg-center" 
                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAd2WKE_7X3m0kIeEjrlEAWaognOmKpRmK4awqPaUuRHNAB5Ab7DAse2SKTLmrQMb8IlSq8IqdVmh_h5FSIzmjUsLqZBgHdjuNkzOv4AEf44X4MJlvaIl78J1a9GJrEoIwqt4UAyTJKQ9rQrx6NvohGvYlGOWEI_YE5_QMoN10T1eGmYVl_NGIez_-awk-6gFRc9O0SvVKVbhBr6HzsmawsroiWn1Pnk2b67JABaCTOVC8kpe00WAMLJFKo6zFk4HhSSc0H_CAbdtw")'}}
                  ></div>
                  <div className="w-2/3 p-4 flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-header font-bold text-base text-white">Autumn in Kyoto</h4>
                        <p className="text-ocean-aqua/60 text-xs">Oct 12 - Oct 24, 2023</p>
                      </div>
                      <span className="material-symbols-outlined text-primary text-lg">verified</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="bg-ocean-aqua/10 text-[10px] px-2 py-0.5 rounded text-ocean-aqua">Japan</span>
                      <span className="bg-ocean-aqua/10 text-[10px] px-2 py-0.5 rounded text-ocean-aqua">Culture</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl bg-white/5 border border-white/10">
                <div className="flex h-24">
                  <div 
                    className="w-1/3 h-full bg-cover bg-center" 
                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAnOEiX1zaCsTh4hNOf0g7nnE1XY1-Z0-_FRIPW2rZ-DyfrJGTDTbwTW4p0YOZ0CPEgyoZuIYM5_s0byYU-4Y6e9slzin45Xy9q8QCTug8caZaOhjN8ZuQwG5DZ-WC395leURoroabfZd0W0kSec_IC_jGEVt7rtGemrYOGW9ssjtzkU7a69dR4kf5G0UpynrMyOw6tuDlD7vRF6hKQiFwZ5DWOS9kV8-cvQXF1HAD0Yt_26O3MDnpl64yNoCfzOOjOZlDIew9FkcY")'}}
                  ></div>
                  <div className="w-2/3 p-4 flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-header font-bold text-base text-white">Parisian Summer</h4>
                        <p className="text-ocean-aqua/60 text-xs">Jun 05 - Jun 15, 2023</p>
                      </div>
                      <span className="material-symbols-outlined text-primary text-lg">verified</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="bg-ocean-aqua/10 text-[10px] px-2 py-0.5 rounded text-ocean-aqua">France</span>
                      <span className="bg-ocean-aqua/10 text-[10px] px-2 py-0.5 rounded text-ocean-aqua">Romance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Navigation */}
        <BottomNavigation />
      </div>
    </div>
  );
}
