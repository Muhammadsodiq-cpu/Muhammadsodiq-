import React, { useState, useRef, useEffect } from 'react';
import { soundManager } from '../../utils/audio';
import { Palette, Eraser, RotateCcw, Download, Sparkles, CheckCircle2, Brush, Star, Heart } from 'lucide-react';

interface DrawingStudioProps {
  onWinStars: (count: number, badgeId?: string) => void;
}

const COLOR_PALETTE = [
  '#ef4444', // Red
  '#f97316', // Orange
  '#f59e0b', // Amber/Yellow
  '#22c55e', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#78350f', // Brown
  '#000000', // Black
];

const TEMPLATES = [
  { id: 'blank', name: 'Oq qog\'oz', icon: '📄' },
  { id: 'apple', name: 'Shirin Olma', icon: '🍎' },
  { id: 'butterfly', name: 'Chiroyli Kapalak', icon: '🦋' },
  { id: 'car', name: 'Tezkor Mashina', icon: '🚗' },
  { id: 'house', name: 'Shinam Uycha', icon: '🏠' },
  { id: 'rocket', name: 'Fazoviy Raketa', icon: '🚀' }
];

const STAMPS = ['⭐', '💖', '🍎', '🐱', '🌸', '👑', '🎈', '☀️'];

export const DrawingStudio: React.FC<DrawingStudioProps> = ({ onWinStars }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTE[0]);
  const [brushSize, setBrushSize] = useState(12);
  const [isRainbow, setIsRainbow] = useState(false);
  const [selectedStamp, setSelectedStamp] = useState<string | null>(null);
  const [isEraser, setIsEraser] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('blank');
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [hasCreatedArt, setHasCreatedArt] = useState(false);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    loadTemplate(selectedTemplate);
  }, []);

  const saveCanvasState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const state = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory(prev => [...prev.slice(-10), state]);
  };

  const loadTemplate = (templateId: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    if (templateId === 'apple') {
      // Outline of an apple
      ctx.beginPath();
      ctx.arc(cx - 30, cy + 10, 60, 0, Math.PI * 2);
      ctx.arc(cx + 30, cy + 10, 60, 0, Math.PI * 2);
      ctx.stroke();
      // stem & leaf
      ctx.beginPath();
      ctx.moveTo(cx, cy - 50);
      ctx.lineTo(cx, cy - 80);
      ctx.stroke();
    } else if (templateId === 'butterfly') {
      // Butterfly wings
      ctx.beginPath();
      ctx.ellipse(cx - 50, cy - 30, 45, 30, Math.PI / 4, 0, Math.PI * 2);
      ctx.ellipse(cx + 50, cy - 30, 45, 30, -Math.PI / 4, 0, Math.PI * 2);
      ctx.ellipse(cx - 40, cy + 30, 35, 25, -Math.PI / 6, 0, Math.PI * 2);
      ctx.ellipse(cx + 40, cy + 30, 35, 25, Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();
      // Body
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10, 45, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (templateId === 'house') {
      // House roof & base
      ctx.beginPath();
      ctx.moveTo(cx - 80, cy - 10);
      ctx.lineTo(cx, cy - 80);
      ctx.lineTo(cx + 80, cy - 10);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeRect(cx - 70, cy - 10, 140, 100);
      ctx.strokeRect(cx - 20, cy + 30, 40, 60); // door
      ctx.strokeRect(cx + 20, cy + 10, 30, 30); // window
    } else if (templateId === 'rocket') {
      // Rocket body
      ctx.beginPath();
      ctx.moveTo(cx, cy - 90);
      ctx.quadraticCurveTo(cx + 50, cy - 30, cx + 40, cy + 50);
      ctx.lineTo(cx - 40, cy + 50);
      ctx.quadraticCurveTo(cx - 50, cy - 30, cx, cy - 90);
      ctx.stroke();
      // Porthole
      ctx.beginPath();
      ctx.arc(cx, cy - 10, 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    saveCanvasState();
  };

  const handleTemplateChange = (tmplId: string) => {
    soundManager.playPop();
    setSelectedTemplate(tmplId);
    loadTemplate(tmplId);
  };

  // Drawing event handlers
  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasCoords(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    saveCanvasState();

    if (selectedStamp) {
      soundManager.playPop();
      ctx.font = `${brushSize * 3}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedStamp, x, y);
      setHasCreatedArt(true);
      return;
    }

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#ffffff' : (isRainbow ? getRandomRainbowColor() : selectedColor);
    setHasCreatedArt(true);
  };

  const getRandomRainbowColor = () => {
    return COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)];
  };

  const onDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || selectedStamp) return;
    const { x, y } = getCanvasCoords(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (isRainbow) {
      ctx.strokeStyle = getRandomRainbowColor();
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setIsDrawing(false);
  };

  const handleUndo = () => {
    soundManager.playPop();
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previous = history[history.length - 2];
    ctx.putImageData(previous, 0, 0);
    setHistory(prev => prev.slice(0, -1));
  };

  const handleDownload = () => {
    soundManager.playFanfare();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `najot-games-rasm-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
    onWinStars(3, 'badge_artist_kid');
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-fuchsia-600 via-pink-500 to-rose-500 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-fuchsia-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🖌️</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Sehrli Rasmxona
            </h1>
          </div>
          <p className="text-pink-100 text-xs sm:text-sm font-semibold max-w-lg">
            Rang-barang qalamlar, kamalak mo'yqalami, stikerlar va ajoyib rasmlarni bo'yash maydoni!
          </p>
        </div>

        {/* Action Button to Download */}
        <button
          onClick={handleDownload}
          className="bg-white text-pink-600 hover:bg-pink-50 font-bold px-4 py-2.5 rounded-2xl shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
        >
          <Download className="w-4 h-4" />
          <span>Rasmni Yuklab Olish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Toolbar */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 border-2 border-pink-100 shadow-md space-y-5">
          
          {/* Templates */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Bo'yash uchun qolip:</label>
            <div className="grid grid-cols-3 gap-1.5">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleTemplateChange(t.id)}
                  className={`p-2 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer border ${
                    selectedTemplate === t.id
                      ? 'bg-pink-50 border-pink-400 text-pink-700 shadow-xs'
                      : 'border-slate-100 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl">{t.icon}</span>
                  <span className="text-[10px] truncate max-w-[60px]">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700">Ranglar:</label>
              <button
                onClick={() => {
                  soundManager.playPop();
                  setIsRainbow(!isRainbow);
                  setSelectedStamp(null);
                  setIsEraser(false);
                }}
                className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border transition-all ${
                  isRainbow ? 'bg-gradient-to-r from-red-400 via-green-400 to-blue-400 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                🌈 Kamalak mo'yqalam
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {COLOR_PALETTE.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedColor(c);
                    setIsRainbow(false);
                    setSelectedStamp(null);
                    setIsEraser(false);
                  }}
                  className={`w-9 h-9 rounded-xl transition-transform cursor-pointer flex items-center justify-center ${
                    selectedColor === c && !isRainbow && !isEraser && !selectedStamp
                      ? 'scale-115 ring-2 ring-pink-500 ring-offset-2 shadow-sm'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Brush Sizes */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Qalam qalinligi:</label>
            <div className="flex gap-2">
              {[
                { label: 'Ingichka', size: 6 },
                { label: 'O\'rta', size: 14 },
                { label: 'Katta', size: 26 },
              ].map((b) => (
                <button
                  key={b.size}
                  onClick={() => {
                    soundManager.playPop();
                    setBrushSize(b.size);
                  }}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    brushSize === b.size
                      ? 'bg-pink-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stickers / Stamps */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Sehrli Tamg'alar (Stikerlar):</label>
            <div className="grid grid-cols-4 gap-2">
              {STAMPS.map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedStamp(selectedStamp === st ? null : st);
                    setIsEraser(false);
                    setIsRainbow(false);
                  }}
                  className={`text-2xl p-2 rounded-xl border transition-all cursor-pointer ${
                    selectedStamp === st
                      ? 'bg-pink-100 border-pink-400 scale-110 shadow-xs'
                      : 'border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Eraser & Undo */}
          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                soundManager.playPop();
                setIsEraser(!isEraser);
                setSelectedStamp(null);
                setIsRainbow(false);
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isEraser ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>O'chirg'ich</span>
            </button>

            <button
              onClick={handleUndo}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Orqaga</span>
            </button>
          </div>

        </div>

        {/* Right Canvas Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-4 sm:p-6 border-2 border-pink-200 shadow-lg text-center flex flex-col items-center">
          
          <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-500">
            <span className="font-semibold">
              Holat: {selectedStamp ? `Tamg'a: ${selectedStamp}` : (isEraser ? 'O\'chirg\'ich' : (isRainbow ? 'Kamalak Mo\'yqalam' : 'Chizish'))}
            </span>
            <span className="text-[11px]">Barmog'ingiz yoki sichqoncha bilan chizing 🎨</span>
          </div>

          {/* Canvas */}
          <div className="border-4 border-dashed border-pink-300 rounded-3xl p-2 bg-pink-50/30 shadow-inner w-full flex items-center justify-center overflow-hidden">
            <canvas
              ref={canvasRef}
              width={540}
              height={420}
              onMouseDown={startDraw}
              onMouseMove={onDraw}
              onMouseUp={stopDraw}
              onMouseLeave={stopDraw}
              onTouchStart={startDraw}
              onTouchMove={onDraw}
              onTouchEnd={stopDraw}
              className="touch-none bg-white rounded-2xl cursor-crosshair shadow-md max-w-full h-auto"
            />
          </div>

          {/* Reward button for completed artwork */}
          {hasCreatedArt && (
            <div className="mt-4 animate-in fade-in">
              <button
                onClick={() => {
                  soundManager.playCorrect();
                  onWinStars(3, 'badge_artist_kid');
                  setHasCreatedArt(false);
                }}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold px-6 py-2.5 rounded-2xl shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Rasmni yakunladim! (+3 Yulduz)</span>
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
