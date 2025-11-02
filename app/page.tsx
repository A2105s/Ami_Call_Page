import { WebGLShader } from "@/components/ui/web-gl-shader";
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { Download, WifiOff, Shield, Smartphone } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-black h-screen">
      <WebGLShader/> 
      
      {/* Main Content */}
      <div className="relative z-10 w-full mx-auto max-w-2xl px-6">
        <main className="relative border border-white/20 bg-black/30 backdrop-blur-[40px] rounded-xl p-8 overflow-hidden shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]">
          {/* Frosty overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-xl pointer-events-none" />
          <div className="absolute inset-0 backdrop-saturate-150 rounded-xl pointer-events-none" />
          
          {/* Header */}
          <div className="text-center mb-5 relative">
            <div className="flex items-center justify-center gap-4 mb-3">
              <Image 
                src="/amity_logo.png" 
                alt="Amity Logo" 
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
              />
              <h1 
                className="text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r from-[#01458e] via-[#0266b3] to-[#fabc21] bg-clip-text text-transparent"
                style={{
                  textShadow: '0 0 40px rgba(1,69,142,0.3), 0 0 80px rgba(250,188,33,0.2)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                }}
              >
                AmiCall
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-white/90 mb-2 font-bold tracking-wide">
              Offline Attendance App for AUMP
            </p>
            <p className="text-white/70 text-sm max-w-lg mx-auto font-medium">
             Attendance tracking reimagined with offline-first technology, seamless synchronization, and enterprise-grade security for AUMP faculty members.
            </p>
          </div>
          
          {/* Download Button */}
          <div className="flex justify-center mb-6 relative">
            <button
              className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden tracking-tighter text-white bg-violet-600/80 backdrop-blur-sm rounded-md group border border-white/30"
              aria-label="Download AmiCall Apk"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-gradient-to-r from-violet-600 to-green-500 rounded-full group-hover:w-[400px] group-hover:h-[400px]"></span>
              
              <span className="absolute bottom-0 left-0 h-full -ml-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-auto h-full opacity-100 object-stretch"
                  viewBox="0 0 487 487"
                >
                  <path
                    fillOpacity=".1"
                    fillRule="nonzero"
                    fill="#FFF"
                    d="M0 .3c67 2.1 134.1 4.3 186.3 37 52.2 32.7 89.6 95.8 112.8 150.6 23.2 54.8 32.3 101.4 61.2 149.9 28.9 48.4 77.7 98.8 126.4 149.2H0V.3z"
                  ></path>
                </svg>
              </span>
              
              <span className="absolute top-0 right-0 w-12 h-full -mr-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="object-cover w-full h-full"
                  viewBox="0 0 487 487"
                >
                  <path
                    fillOpacity=".1"
                    fillRule="nonzero"
                    fill="#FFF"
                    d="M487 486.7c-66.1-3.6-132.3-7.3-186.3-37s-95.9-85.3-126.2-137.2c-30.4-51.8-49.3-99.9-76.5-151.4C70.9 109.6 35.6 54.8.3 0H487v486.7z"
                  ></path>
                </svg>
              </span>
              
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-200"></span>
              
              <span className="relative text-base font-semibold flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download AmiCall Apk
              </span>
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto relative">
            <div className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-blue-500/50 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-blue-500/30 rounded-2xl flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
                <WifiOff className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-white font-bold mb-1 text-base">Offline First</h3>
              <p className="text-white/70 text-xs font-medium">Works without internet connection</p>
            </div>
            
            <div className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-blue-500/50 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-green-500/30 rounded-2xl flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
                <Shield className="w-6 h-6 text-green-300" />
              </div>
              <h3 className="text-white font-bold mb-1 text-base">Secure & Private</h3>
              <p className="text-white/70 text-xs font-medium">Faculty data protection guaranteed</p>
            </div>
            
            <div className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-blue-500/50 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-purple-500/30 rounded-2xl flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
                <Smartphone className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="text-white font-bold mb-1 text-base">Cross Platform</h3>
              <p className="text-white/70 text-xs font-medium">Available on iOS and Android</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
