import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Minimize2 } from 'lucide-react';
import type { ReferenceImage as ReferenceImageType } from '../types';

interface ReferenceImageProps {
  image: ReferenceImageType;
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
}

export const ReferenceImage: React.FC<ReferenceImageProps> = ({ 
  image, 
  isMinimized = false, 
  onToggleMinimize 
}) => {
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  if (isMinimized) {
    return (
      <div className="reference-minimized bg-white rounded-lg shadow-md p-2 w-24 h-32">
        <div className="relative h-full">
          <img
            src={image.url}
            alt={image.title}
            className="w-full h-full object-cover rounded cursor-pointer"
            onClick={onToggleMinimize}
          />
          <button
            onClick={onToggleMinimize}
            className="absolute top-1 right-1 p-1 bg-black bg-opacity-50 text-white rounded hover:bg-opacity-70"
          >
            <Maximize2 size={12} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reference-container bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="reference-header bg-gray-50 px-4 py-2 flex items-center justify-between border-b">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-800 truncate">{image.title}</h3>
          <p className="text-xs text-gray-500 capitalize">{image.category}</p>
        </div>
        
        {/* Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 0.5}
            className="p-1 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ZoomOut size={16} />
          </button>
          
          <span className="text-xs text-gray-500 min-w-[3rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            className="p-1 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ZoomIn size={16} />
          </button>
          
          {onToggleMinimize && (
            <button
              onClick={onToggleMinimize}
              className="p-1 text-gray-600 hover:text-gray-800"
            >
              <Minimize2 size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Image Container */}
      <div 
        className="reference-image-container relative overflow-hidden bg-gray-100"
        style={{ height: '400px' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img
          src={image.url}
          alt={image.title}
          className={`object-contain w-full h-full transition-transform ${
            zoom > 1 ? 'cursor-move' : 'cursor-default'
          }`}
          style={{
            transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
            transformOrigin: 'center center',
          }}
          draggable={false}
        />
        
        {/* Loading overlay */}
        <div className="absolute inset-0 bg-gray-200 animate-pulse opacity-0" />
      </div>
    </div>
  );
};