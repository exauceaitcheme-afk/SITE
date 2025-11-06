import React, { useState, useRef, useEffect } from 'react';

// Types
type Tool = 'select' | 'color' | 'text' | 'image' | 'layers';
type TShirtView = 'front' | 'back';

interface Layer {
  id: string;
  type: 'text' | 'image';
  content: string; // text content or image src
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  view: TShirtView;
  fontSize: number;
  fontFamily: string;
}

const DraggableResizableRotatable: React.FC<{
  layer: Layer;
  onUpdate: (id: string, updates: Partial<Layer>) => void;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
}> = ({ layer, onUpdate, isSelected, onSelect }) => {
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onSelect(layer.id);
    const startX = e.clientX;
    const startY = e.clientY;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      onUpdate(layer.id, { x: layer.x + dx, y: layer.y + dy });
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleResize = (e: React.MouseEvent<HTMLDivElement>) => {
     e.preventDefault();
     e.stopPropagation();
     const startX = e.clientX;
     const startY = e.clientY;
     const startWidth = layer.width;
     const startHeight = layer.height;

     const handleMouseMove = (moveEvent: MouseEvent) => {
         const newWidth = startWidth + (moveEvent.clientX - startX);
         const newHeight = startHeight + (moveEvent.clientY - startY);
         onUpdate(layer.id, { width: newWidth > 10 ? newWidth: 10, height: newHeight > 10 ? newHeight: 10 });
     };
     const handleMouseUp = () => {
         document.removeEventListener('mousemove', handleMouseMove);
         document.removeEventListener('mouseup', handleMouseUp);
     };
     document.addEventListener('mousemove', handleMouseMove);
     document.addEventListener('mouseup', handleMouseUp);
  };
  
    const handleRotate = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!itemRef.current) return;
        
        const rect = itemRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const angle = Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX) * (180 / Math.PI);
            onUpdate(layer.id, { rotation: angle + 90 }); // +90 offset to start correctly
        };
        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

  return (
    <div
      ref={itemRef}
      onMouseDown={handleMouseDown}
      style={{
        position: 'absolute',
        left: layer.x,
        top: layer.y,
        width: layer.width,
        height: layer.height,
        transform: `rotate(${layer.rotation}deg)`,
        cursor: 'move',
        border: isSelected ? '2px dashed #10b981' : 'none',
        padding: '2px',
      }}
    >
      {layer.type === 'text' ? (
        <span style={{ fontSize: layer.fontSize, fontFamily: layer.fontFamily, whiteSpace: 'nowrap' }}>{layer.content}</span>
      ) : (
        <img src={layer.content} alt="custom" className="w-full h-full object-contain" />
      )}
      {isSelected && (
        <>
          <div onMouseDown={handleRotate} className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-emerald-500 rounded-full cursor-alias"></div>
          <div onMouseDown={handleResize} className="absolute -bottom-2 -right-2 w-4 h-4 bg-emerald-500 rounded-full cursor-nwse-resize"></div>
        </>
      )}
    </div>
  );
};

const ToolButton: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} title={label} className={`w-full flex flex-col items-center p-3 transition-colors duration-200 ${isActive ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
        {icon}
        <span className="text-xs mt-1">{label}</span>
    </button>
);

const Customizer3D: React.FC = () => {
    const [activeTool, setActiveTool] = useState<Tool>('color');
    const [tshirtColor, setTshirtColor] = useState('#ffffff');
    const [tshirtView, setTshirtView] = useState<TShirtView>('front');
    const [layers, setLayers] = useState<Layer[]>([]);
    const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
    const [textInput, setTextInput] = useState('Votre Texte');
    
    const canvasRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const selectedLayer = layers.find(l => l.id === selectedLayerId);

    const updateLayer = (id: string, updates: Partial<Layer>) => {
        setLayers(layers.map(l => l.id === id ? { ...l, ...updates } : l));
    };

    const addLayer = (type: 'text' | 'image', content: string) => {
        const newLayer: Layer = {
            id: `${type}-${Date.now()}`,
            type,
            content,
            x: 50, y: 100,
            width: type === 'text' ? 150 : 100,
            height: type === 'text' ? 50 : 100,
            rotation: 0,
            view: tshirtView,
            fontSize: 24,
            fontFamily: 'Arial'
        };
        setLayers([...layers, newLayer]);
        setSelectedLayerId(newLayer.id);
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => addLayer('image', e.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const deleteLayer = (id: string) => {
        setLayers(layers.filter(l => l.id !== id));
        if (selectedLayerId === id) setSelectedLayerId(null);
    };

    const colors = [ '#ffffff', '#262626', '#a3a3a3', '#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6'];
    const fonts = ['Arial', 'Verdana', 'Times New Roman', 'Courier New', 'Georgia', 'Impact'];

    return (
        <div className="flex flex-col md:flex-row h-[90vh] bg-slate-100">
            {/* Toolbar */}
            <div className="w-full md:w-20 bg-slate-800 text-white flex flex-row md:flex-col items-center">
                <ToolButton label="Sélection" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>} isActive={activeTool === 'select'} onClick={() => setActiveTool('select')} />
                <ToolButton label="Couleur" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>} isActive={activeTool === 'color'} onClick={() => setActiveTool('color')} />
                <ToolButton label="Texte" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v12M17 10l4 4m0-4l-4 4" /></svg>} isActive={activeTool === 'text'} onClick={() => setActiveTool('text')} />
                <ToolButton label="Image" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} isActive={activeTool === 'image'} onClick={() => setActiveTool('image')} />
                <ToolButton label="Calques" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>} isActive={activeTool === 'layers'} onClick={() => setActiveTool('layers')} />
            </div>

            {/* Canvas */}
            <div className="flex-grow flex flex-col items-center justify-center p-4" onClick={() => setSelectedLayerId(null)}>
                <div className="mb-4 flex space-x-2">
                    <button onClick={() => setTshirtView('front')} className={`px-4 py-2 rounded font-semibold ${tshirtView === 'front' ? 'bg-emerald-500 text-white' : 'bg-white'}`}>Avant</button>
                    <button onClick={() => setTshirtView('back')} className={`px-4 py-2 rounded font-semibold ${tshirtView === 'back' ? 'bg-emerald-500 text-white' : 'bg-white'}`}>Arrière</button>
                </div>
                 <div ref={canvasRef} className="relative w-[350px] h-[450px] sm:w-[400px] sm:h-[500px]" >
                    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="w-full h-full drop-shadow-2xl">
                        <path d="M 20 5 L 80 5 L 95 20 L 85 80 L 15 80 L 5 20 Z" fill={tshirtColor} stroke="#e2e8f0" strokeWidth="0.5"/>
                        <path d="M 20 5 L 35 5 Q 50 15 65 5 L 80 5 L 70 15 L 30 15 Z" fill={tshirtColor} stroke="#e2e8f0" strokeWidth="0.5"/>
                        <path d="M 5 20 L 20 25 L 20 35 L 10 30 Z" fill={tshirtColor} stroke="#e2e8f0" strokeWidth="0.5"/>
                        <path d="M 95 20 L 80 25 L 80 35 L 90 30 Z" fill={tshirtColor} stroke="#e2e8f0" strokeWidth="0.5"/>
                    </svg>
                    <div className="absolute inset-0">
                        {layers.filter(l => l.view === tshirtView).map(layer => (
                            <DraggableResizableRotatable key={layer.id} layer={layer} onUpdate={updateLayer} isSelected={layer.id === selectedLayerId} onSelect={setSelectedLayerId} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Properties Panel */}
            <div className="w-full md:w-80 bg-white shadow-lg p-6 overflow-y-auto">
                <h3 className="text-xl font-bold mb-4 border-b pb-2">Propriétés</h3>
                
                {activeTool === 'color' && (
                    <div>
                        <h4 className="font-semibold mb-2">Couleur du T-shirt</h4>
                        <div className="grid grid-cols-4 gap-2">
                        {colors.map(c => <button key={c} onClick={() => setTshirtColor(c)} style={{backgroundColor: c}} className={`w-12 h-12 rounded border-2 ${tshirtColor === c ? 'border-emerald-500' : 'border-slate-200'}`}></button>)}
                        </div>
                    </div>
                )}

                {activeTool === 'text' && (
                    <div>
                        <h4 className="font-semibold mb-2">Ajouter du Texte</h4>
                        <input type="text" value={textInput} onChange={e => setTextInput(e.target.value)} className="w-full p-2 border rounded mb-2"/>
                        <button onClick={() => addLayer('text', textInput)} className="w-full bg-emerald-500 text-white font-bold py-2 px-4 rounded">Ajouter</button>
                    </div>
                )}

                {activeTool === 'image' && (
                    <div>
                        <h4 className="font-semibold mb-2">Importer une Image</h4>
                        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
                        <button onClick={() => fileInputRef.current?.click()} className="w-full bg-slate-200 text-slate-800 p-3 rounded-md font-semibold hover:bg-slate-300">
                           Choisir une image...
                        </button>
                    </div>
                )}
                 {activeTool === 'layers' && (
                    <div>
                        <h4 className="font-semibold mb-2">Calques</h4>
                        <ul className="space-y-2">
                        {layers.filter(l => l.view === tshirtView).map(l => (
                            <li key={l.id} onClick={() => setSelectedLayerId(l.id)} className={`p-2 rounded flex justify-between items-center cursor-pointer ${selectedLayerId === l.id ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                                <span>{l.type}: {l.type === 'text' ? l.content.substring(0,10)+'...' : l.id.substring(0,10)}</span>
                                <button onClick={() => deleteLayer(l.id)} className="text-red-500 hover:text-red-700">X</button>
                            </li>
                        ))}
                        </ul>
                    </div>
                )}

                {selectedLayer && (
                    <div className="mt-6 pt-4 border-t">
                        <h4 className="font-semibold mb-2">Élément sélectionné</h4>
                        {selectedLayer.type === 'text' && (
                            <>
                                <div className="mb-2">
                                    <label className="block text-sm font-medium">Texte</label>
                                    <input type="text" value={selectedLayer.content} onChange={e => updateLayer(selectedLayer.id, { content: e.target.value })} className="w-full p-1 border rounded" />
                                </div>
                                <div className="mb-2">
                                    <label className="block text-sm font-medium">Taille Police</label>
                                    <input type="number" value={selectedLayer.fontSize} onChange={e => updateLayer(selectedLayer.id, { fontSize: parseInt(e.target.value) })} className="w-full p-1 border rounded" />
                                </div>
                                <div className="mb-2">
                                    <label className="block text-sm font-medium">Police</label>
                                    <select value={selectedLayer.fontFamily} onChange={e => updateLayer(selectedLayer.id, { fontFamily: e.target.value })} className="w-full p-1 border rounded">
                                        {fonts.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                </div>
                            </>
                        )}
                         <div className="mb-2">
                            <label className="block text-sm font-medium">Rotation</label>
                            <input type="range" min="0" max="360" value={selectedLayer.rotation} onChange={e => updateLayer(selectedLayer.id, { rotation: parseInt(e.target.value) })} className="w-full" />
                        </div>
                        <button onClick={() => deleteLayer(selectedLayer.id)} className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded mt-4">Supprimer</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Customizer3D;