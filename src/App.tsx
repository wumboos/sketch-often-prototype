import { useState, useCallback } from 'react';
import { Settings, User, Smartphone, Image, Palette } from 'lucide-react';
import { Timer } from './components/Timer';
import { ReferenceImage } from './components/ReferenceImage';
import { DrawingCanvas } from './components/DrawingCanvas';
import { ReferenceSelector } from './components/ReferenceSelector';
import type { ReferenceImage as ReferenceImageType } from './types';
import './App.css';

function App() {
  const [currentImage, setCurrentImage] = useState<ReferenceImageType | null>(null);
  const [sessionDuration, setSessionDuration] = useState(300); // 5 minutes
  const [showSelector, setShowSelector] = useState(false);
  const [isReferenceMinimized, setIsReferenceMinimized] = useState(false);
  const [savedDrawings, setSavedDrawings] = useState<string[]>([]);

  const handleImageSelect = useCallback((image: ReferenceImageType, duration: number) => {
    setCurrentImage(image);
    setSessionDuration(duration);
    setShowSelector(false);
    setIsReferenceMinimized(false);
  }, []);

  const handleTimerComplete = useCallback(() => {
    alert('Time\'s up! Great job on your sketch!');
  }, []);

  const handleSaveDrawing = useCallback((dataURL: string) => {
    setSavedDrawings(prev => [...prev, dataURL]);
    alert('Drawing saved!');
  }, []);

  const startNewSession = () => {
    setShowSelector(true);
  };

  return (
    <div className="app min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">SketchOften</h1>
            </div>

            {/* Header Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={startNewSession}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Image size={16} />
                <span>New Session</span>
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-800">
                <Settings size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-800">
                <User size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-800">
                <Smartphone size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentImage ? (
          <div className="drawing-session">
            {/* Session Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Drawing Session</h2>
                <p className="text-gray-600">
                  Category: <span className="capitalize font-medium">{currentImage.category}</span>
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Timer
                  duration={sessionDuration}
                  onComplete={handleTimerComplete}
                  autoStart={false}
                />
                <button
                  onClick={startNewSession}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Change Reference
                </button>
              </div>
            </div>

            {/* Drawing Interface */}
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Reference Image Panel */}
              <div className={`transition-all duration-300 ${
                isReferenceMinimized ? 'lg:col-span-1' : 'lg:col-span-1'
              }`}>
                <ReferenceImage
                  image={currentImage}
                  isMinimized={isReferenceMinimized}
                  onToggleMinimize={() => setIsReferenceMinimized(!isReferenceMinimized)}
                />
              </div>

              {/* Drawing Canvas */}
              <div className={`transition-all duration-300 ${
                isReferenceMinimized ? 'lg:col-span-3' : 'lg:col-span-3'
              }`}>
                <DrawingCanvas
                  width={800}
                  height={600}
                  onSave={handleSaveDrawing}
                />
              </div>
            </div>

            {/* Session Stats */}
            <div className="mt-6 bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Session Progress: Drawing "{currentImage.title}"
                </div>
                <div className="text-sm text-gray-600">
                  Saved Drawings: {savedDrawings.length}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Welcome Screen */
          <div className="welcome-screen text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to SketchOften
              </h2>
              
              <p className="text-gray-600 mb-8">
                Practice your drawing skills with timed sessions and reference images. 
                Choose from various categories and improve your artistic abilities.
              </p>

              <button
                onClick={startNewSession}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg flex items-center space-x-3 mx-auto transition-colors text-lg"
              >
                <Image size={24} />
                <span>Start Drawing Session</span>
              </button>

              {/* Quick Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-500">12+</div>
                  <div className="text-sm text-gray-600">Categories</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-500">500+</div>
                  <div className="text-sm text-gray-600">References</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-500">{savedDrawings.length}</div>
                  <div className="text-sm text-gray-600">Your Drawings</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Reference Selector Modal */}
      {showSelector && (
        <ReferenceSelector
          onImageSelect={handleImageSelect}
          onClose={() => setShowSelector(false)}
        />
      )}
    </div>
  );
}

export default App;
