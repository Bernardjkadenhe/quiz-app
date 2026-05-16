import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { Landmark, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, X, Star, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';

interface MapExplorerProps {
  landmarks: Landmark[];
  profile: UserProfile | null;
}

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

export default function MapExplorer({ landmarks, profile }: MapExplorerProps) {
  const { updateProfile } = useAuth();
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);

  const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

  if (!hasValidKey) {
    return (
      <div className="flex h-[600px] flex-col items-center justify-center rounded-[2.5rem] bg-white p-8 text-center shadow-sm">
        <MapPin className="mb-4 h-12 w-12 text-gray-300" />
        <h2 className="font-serif text-2xl">Interactive Map Locked</h2>
        <p className="mt-2 text-gray-500 italic max-w-sm mx-auto">
          To explore the landmarks of Africa, please provide a valid Google Maps Platform API key in the secrets panel.
        </p>
        <div className="mt-8 space-y-2 text-sm text-left">
            <p className="font-bold text-gray-700">How to unlock:</p>
            <ol className="list-decimal pl-4 space-y-1 text-gray-500">
                <li>Go to Google Cloud Console and get an API Key</li>
                <li>Open Settings → Secrets in AI Studio</li>
                <li>Add GOOGLE_MAPS_PLATFORM_KEY</li>
            </ol>
        </div>
      </div>
    );
  }

  const handleMarkerClick = (landmark: Landmark) => {
    setSelectedLandmark(landmark);
    // Track discovery
    if (profile && !profile.discoveredLandmarks.includes(landmark.id)) {
        updateProfile({
            discoveredLandmarks: [...profile.discoveredLandmarks, landmark.id],
            xp: (profile.xp || 0) + 20
        });
    }
  };

  return (
    <div className="relative h-[calc(100vh-200px)] min-h-[500px] w-full overflow-hidden rounded-[2.5rem] bg-white shadow-lg border border-gray-100">
      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={{ lat: 1.6508, lng: 16.5836 }} // Center of Africa approximately
          defaultZoom={4}
          mapId="AFRICA_EXPLORER_MAP"
          gestureHandling="greedy"
          disableDefaultUI={false}
          style={{ width: '100%', height: '100%' }}
        >
          {landmarks.map((landmark) => (
            <MarkerWithInfo 
                key={landmark.id} 
                landmark={landmark} 
                onClick={() => handleMarkerClick(landmark)}
                isDiscovered={profile?.discoveredLandmarks.includes(landmark.id)}
            />
          ))}
        </Map>
      </APIProvider>

      {/* Side Info Panel */}
      <AnimatePresence>
        {selectedLandmark && (
            <motion.div
                initial={{ x: 400 }}
                animate={{ x: 0 }}
                exit={{ x: 400 }}
                className="absolute right-0 top-0 h-full w-full max-w-sm bg-white/95 backdrop-blur-md shadow-2xl z-10 p-8 overflow-y-auto"
            >
                <button 
                    onClick={() => setSelectedLandmark(null)}
                    className="absolute right-6 top-6 p-2 text-gray-400 hover:text-gray-900 transition-colors"
                >
                    <X className="h-6 w-6" />
                </button>

                <div className="mt-8 space-y-6">
                    <span className="rounded-full bg-[#f5f5f0] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#5A5A40]">
                        {selectedLandmark.category}
                    </span>
                    
                    <div className="space-y-2">
                        <h3 className="font-serif text-3xl leading-tight">{selectedLandmark.name}</h3>
                        <p className="flex items-center gap-2 text-sm italic text-gray-500">
                            <Compass className="h-4 w-4" />
                            {selectedLandmark.country}
                        </p>
                    </div>

                    <div className="aspect-[4/3] rounded-3xl bg-gray-100 overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="h-full w-full flex items-center justify-center text-gray-300 italic text-xs p-8 text-center">
                            AI visualization of {selectedLandmark.name} would appear here.
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-gray-600 leading-relaxed font-serif">
                            {selectedLandmark.description}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-[#5A5A40] p-6 text-white text-center">
                        <div className="flex justify-center gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map(i => (
                                <Star key={i} className="h-4 w-4 fill-white text-white" />
                            ))}
                        </div>
                        <p className="text-xl font-bold">Must Visit</p>
                        <p className="text-xs text-white/70">Added to your discovered list!</p>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Discovery Counter overlay */}
      <div className="absolute left-6 bottom-6 flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-sm px-4 py-3 shadow-lg border border-gray-100">
         <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
         <span className="text-sm font-medium text-gray-700">
            {profile?.discoveredLandmarks.length || 0} Landmarks Explored
         </span>
      </div>
    </div>
  );
}

function MarkerWithInfo({ landmark, onClick, isDiscovered }: { landmark: Landmark, onClick: () => void, isDiscovered?: boolean }) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={landmark.location}
      onClick={onClick}
      title={landmark.name}
    >
      <div className={cn(
          "flex items-center justify-center h-10 w-10 rounded-full border-4 border-white shadow-lg transition-transform hover:scale-110",
          isDiscovered ? "bg-[#5A5A40]" : "bg-gray-400"
      )}>
        <MapPin className="h-5 w-5 text-white" />
      </div>
    </AdvancedMarker>
  );
}
