import { useState, useRef } from 'react';
import { GraffitiText } from './components/GraffitiText';

export function App() {
  const [text, setText] = useState('GRAFFITI');
  const [fillColor, setFillColor] = useState('#FF006E');
  const [outlineColor, setOutlineColor] = useState('#000000');
  const [highlightColor, setHighlightColor] = useState('#FFFFFF');
  const [fontSize, setFontSize] = useState(120);
  const [style, setStyle] = useState<'bubble' | 'cartoon' | 'wild' | '3d'>('bubble');
  const [animation, setAnimation] = useState<'none' | 'pulse' | 'bounce' | 'shake'>('none');
  const [dripIntensity, setDripIntensity] = useState(5);
  const [texture, setTexture] = useState<'spray' | 'smooth' | 'rough' | 'metallic'>('spray');
  
  const graffitiRef = useRef<{ download: () => void, animate: () => void }>(null);

  const presetTexts = ['STREET', 'ART', 'BOMB', 'STYLE', 'WILD', 'FRESH', 'CREW', 'KING'];
  
  const presetColorSchemes = [
    { fill: '#FF006E', outline: '#000000', highlight: '#FFFFFF', name: 'Classic' },
    { fill: '#00F5FF', outline: '#000000', highlight: '#FFFFFF', name: 'Cyan' },
    { fill: '#00FF41', outline: '#000000', highlight: '#FFFF00', name: 'Neon' },
    { fill: '#FFBE0B', outline: '#FB5607', highlight: '#FFFFFF', name: 'Fire' },
    { fill: '#8338EC', outline: '#000000', highlight: '#C1FF9B', name: 'Purple' },
    { fill: '#FF006E', outline: '#3A86FF', highlight: '#FFFFFF', name: 'Pink Blue' },
    { fill: '#FF4365', outline: '#00D9FF', highlight: '#FFFF00', name: 'Candy' },
    { fill: '#06FFA5', outline: '#FF4365', highlight: '#FFFFFF', name: 'Tropical' },
  ];

  const handleDownload = () => {
    if (graffitiRef.current) {
      graffitiRef.current.download();
    }
  };

  const handleAnimate = () => {
    if (graffitiRef.current && animation !== 'none') {
      graffitiRef.current.animate();
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Animated brick wall background */}
      <div className="absolute inset-0 brick-wall animated-wall" />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-black opacity-20" />
      
      {/* Spray particles effect */}
      <div className="absolute inset-0 spray-particles" />
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header with animation */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black text-white mb-2 tracking-wider header-glow animate-flicker" style={{ 
            textShadow: '3px 3px 0px #000, 6px 6px 0px #FF006E, 0 0 20px #FF006E',
            fontFamily: "'Comic Sans MS', cursive, sans-serif"
          }}>
            GRAFFITI GENERATOR
          </h1>
          <p className="text-xl text-gray-300 font-bold animate-glow">CREATE YOUR STREET ART MASTERPIECE</p>
        </div>

        {/* Graffiti Display */}
        <div className="flex justify-center items-center mb-8 bg-black bg-opacity-30 rounded-lg p-8 backdrop-blur-sm border-2 border-gray-700 relative overflow-hidden canvas-container">
          <GraffitiText 
            ref={graffitiRef}
            text={text}
            colors={{ fill: fillColor, outline: outlineColor, highlight: highlightColor }}
            fontSize={fontSize}
            style={style}
            animation={animation}
            dripIntensity={dripIntensity}
            texture={texture}
          />
        </div>

        {/* Controls */}
        <div className="max-w-6xl mx-auto bg-black bg-opacity-80 rounded-lg p-6 backdrop-blur-sm border-2 border-gray-700">
          {/* Text Input */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Your Text</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 bg-gray-900 text-white border-2 border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 font-bold text-lg uppercase tracking-wider transition-all"
              placeholder="Enter your text..."
              maxLength={15}
            />
          </div>

          {/* Preset Texts */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Quick Tags</label>
            <div className="flex flex-wrap gap-2">
              {presetTexts.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setText(preset)}
                  className="px-4 py-2 bg-gray-900 text-white border-2 border-gray-600 rounded-lg hover:bg-purple-600 hover:border-purple-500 transition-all font-bold text-sm uppercase transform hover:scale-105"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Graffiti Style */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Style</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'bubble', label: 'Bubble', icon: '⭕' },
                { value: 'cartoon', label: 'Cartoon', icon: '🎨' },
                { value: 'wild', label: 'Wild', icon: '⚡' },
                { value: '3d', label: '3D', icon: '📐' },
              ].map((s) => (
                <button
                  key={s.value}
                  onClick={() => setStyle(s.value as any)}
                  className={`p-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    style === s.value
                      ? 'bg-purple-600 border-2 border-purple-400 text-white'
                      : 'bg-gray-900 border-2 border-gray-600 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-sm uppercase">{s.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Animation */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Animation</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'none', label: 'Static', icon: '⏸️' },
                { value: 'pulse', label: 'Pulse', icon: '💓' },
                { value: 'bounce', label: 'Bounce', icon: '⚡' },
                { value: 'shake', label: 'Shake', icon: '🎯' },
              ].map((a) => (
                <button
                  key={a.value}
                  onClick={() => setAnimation(a.value as any)}
                  className={`p-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    animation === a.value
                      ? 'bg-cyan-600 border-2 border-cyan-400 text-white'
                      : 'bg-gray-900 border-2 border-gray-600 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <div className="text-2xl mb-1">{a.icon}</div>
                  <div className="text-sm uppercase">{a.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Texture */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Texture</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'spray', label: 'Spray', icon: '🎨' },
                { value: 'smooth', label: 'Smooth', icon: '✨' },
                { value: 'rough', label: 'Rough', icon: '💥' },
                { value: 'metallic', label: 'Metal', icon: '⚡' },
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTexture(t.value as any)}
                  className={`p-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    texture === t.value
                      ? 'bg-orange-600 border-2 border-orange-400 text-white'
                      : 'bg-gray-900 border-2 border-gray-600 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <div className="text-2xl mb-1">{t.icon}</div>
                  <div className="text-sm uppercase">{t.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Color Schemes */}
          <div className="mb-6">
            <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Color Schemes</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {presetColorSchemes.map((scheme) => (
                <button
                  key={scheme.name}
                  onClick={() => {
                    setFillColor(scheme.fill);
                    setOutlineColor(scheme.outline);
                    setHighlightColor(scheme.highlight);
                  }}
                  className="flex items-center gap-3 p-3 bg-gray-900 border-2 border-gray-600 rounded-lg hover:border-purple-500 transition-all transform hover:scale-105"
                >
                  <div className="flex">
                    <div 
                      className="w-8 h-6 border-2 border-black rounded-sm"
                      style={{ backgroundColor: scheme.fill }}
                    />
                    <div 
                      className="w-8 h-6 border-2 border-black -ml-1 rounded-sm"
                      style={{ backgroundColor: scheme.outline }}
                    />
                    <div 
                      className="w-8 h-6 border-2 border-black -ml-1 rounded-sm"
                      style={{ backgroundColor: scheme.highlight }}
                    />
                  </div>
                  <span className="text-white font-bold text-sm uppercase">{scheme.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Color Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Fill Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={fillColor}
                  onChange={(e) => setFillColor(e.target.value)}
                  className="w-20 h-12 bg-gray-900 border-2 border-gray-600 rounded cursor-pointer transition-all hover:border-purple-500"
                />
                <span className="text-white font-mono text-sm font-bold">{fillColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Outline Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={outlineColor}
                  onChange={(e) => setOutlineColor(e.target.value)}
                  className="w-20 h-12 bg-gray-900 border-2 border-gray-600 rounded cursor-pointer transition-all hover:border-purple-500"
                />
                <span className="text-white font-mono text-sm font-bold">{outlineColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">Highlight Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={highlightColor}
                  onChange={(e) => setHighlightColor(e.target.value)}
                  className="w-20 h-12 bg-gray-900 border-2 border-gray-600 rounded cursor-pointer transition-all hover:border-purple-500"
                />
                <span className="text-white font-mono text-sm font-bold">{highlightColor}</span>
              </div>
            </div>
          </div>

          {/* Font Size & Drip Intensity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">
                Font Size: {fontSize}px
              </label>
              <input
                type="range"
                min="60"
                max="200"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            <div>
              <label className="block text-white text-sm font-bold mb-2 uppercase tracking-wide">
                Drip Intensity: {dripIntensity}
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={dripIntensity}
                onChange={(e) => setDripIntensity(Number(e.target.value))}
                className="w-full h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={handleDownload}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all border-2 border-purple-500 uppercase tracking-wider transform hover:scale-105 shadow-lg"
            >
              💾 Download Image
            </button>
            <button
              onClick={handleAnimate}
              disabled={animation === 'none'}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all border-2 border-cyan-500 uppercase tracking-wider transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ✨ Trigger Animation
            </button>
            <button
              onClick={() => {
                setText('GRAFFITI');
                setFillColor('#FF006E');
                setOutlineColor('#000000');
                setHighlightColor('#FFFFFF');
                setFontSize(120);
                setStyle('bubble');
                setAnimation('none');
                setDripIntensity(5);
                setTexture('spray');
              }}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-bold rounded-lg hover:from-gray-800 hover:to-gray-900 transition-all border-2 border-gray-600 uppercase tracking-wider transform hover:scale-105 shadow-lg"
            >
              🔄 Reset All
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm animate-pulse">
            🎨 Create authentic street art with bubble letters, spray drips, animations & cartoon effects
          </p>
        </div>
      </div>
    </div>
  );
}
