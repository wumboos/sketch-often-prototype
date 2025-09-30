import React, { useRef, useCallback, useState } from 'react';
import { Stage, Layer, Line } from 'react-konva';
import { Undo2, Redo2, Trash2, Save, Brush, Eraser } from 'lucide-react';
import type { ToolType } from '../types';

interface DrawingCanvasProps {
  width?: number;
  height?: number;
  onSave?: (dataURL: string) => void;
}

interface LineData {
  tool: ToolType;
  points: number[];
  color: string;
  strokeWidth: number;
  globalCompositeOperation: 'source-over' | 'destination-out';
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ 
  width = 800, 
  height = 600, 
  onSave 
}) => {
  const stageRef = useRef<any>(null);
  const [lines, setLines] = useState<LineData[]>([]);
  const [history, setHistory] = useState<LineData[][]>([[]]);
  const [historyStep, setHistoryStep] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  
  // Tool settings
  const [currentTool, setCurrentTool] = useState<ToolType>('brush');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);

  const handleMouseDown = useCallback((e: any) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    
    const newLine: LineData = {
      tool: currentTool,
      points: [pos.x, pos.y],
      color: strokeColor,
      strokeWidth: strokeWidth,
      globalCompositeOperation: currentTool === 'eraser' ? 'destination-out' : 'source-over',
    };
    
    setLines([...lines, newLine]);
  }, [currentTool, strokeColor, strokeWidth, lines]);

  const handleMouseMove = useCallback((e: any) => {
    if (!isDrawing) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    const lastLine = lines[lines.length - 1];
    
    if (lastLine) {
      lastLine.points = lastLine.points.concat([point.x, point.y]);
      setLines([...lines.slice(0, -1), lastLine]);
    }
  }, [isDrawing, lines]);

  const handleMouseUp = useCallback(() => {
    if (!isDrawing) return;
    
    setIsDrawing(false);
    
    // Save to history
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push([...lines]);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  }, [isDrawing, lines, history, historyStep]);

  const handleUndo = useCallback(() => {
    if (historyStep > 0) {
      const newStep = historyStep - 1;
      setHistoryStep(newStep);
      setLines(history[newStep]);
    }
  }, [historyStep, history]);

  const handleRedo = useCallback(() => {
    if (historyStep < history.length - 1) {
      const newStep = historyStep + 1;
      setHistoryStep(newStep);
      setLines(history[newStep]);
    }
  }, [historyStep, history]);

  const handleClear = useCallback(() => {
    setLines([]);
    const newHistory = [...history, []];
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  }, [history]);

  const handleSave = useCallback(() => {
    if (stageRef.current && onSave) {
      const dataURL = stageRef.current.toDataURL();
      onSave(dataURL);
    }
  }, [onSave]);

  const tools = [
    { id: 'brush' as ToolType, name: 'Brush', icon: Brush },
    { id: 'eraser' as ToolType, name: 'Eraser', icon: Eraser },
  ];

  const colors = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#808080', '#800000'
  ];

  const brushSizes = [1, 2, 4, 8, 12, 16];

  return (
    <div className="drawing-canvas-container bg-white rounded-lg shadow-md overflow-hidden">
      {/* Toolbar */}
      <div className="toolbar bg-gray-50 p-3 border-b flex flex-wrap items-center gap-4">
        {/* Tools */}
        <div className="flex items-center space-x-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setCurrentTool(tool.id)}
              className={`p-2 rounded transition-colors ${
                currentTool === tool.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
              title={tool.name}
            >
              <tool.icon size={16} />
            </button>
          ))}
        </div>

        {/* Colors */}
        <div className="flex items-center space-x-1">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setStrokeColor(color)}
              className={`w-6 h-6 rounded border-2 transition-all ${
                strokeColor === color
                  ? 'border-gray-800 scale-110'
                  : 'border-gray-300 hover:border-gray-500'
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>

        {/* Brush Size */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Size:</span>
          <select
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Number(e.target.value))}
            className="px-2 py-1 border rounded text-sm"
          >
            {brushSizes.map((size) => (
              <option key={size} value={size}>
                {size}px
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 ml-auto">
          <button
            onClick={handleUndo}
            disabled={historyStep <= 0}
            className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Undo"
          >
            <Undo2 size={16} />
          </button>
          
          <button
            onClick={handleRedo}
            disabled={historyStep >= history.length - 1}
            className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Redo"
          >
            <Redo2 size={16} />
          </button>
          
          <button
            onClick={handleClear}
            className="p-2 text-gray-600 hover:text-red-600"
            title="Clear Canvas"
          >
            <Trash2 size={16} />
          </button>
          
          <button
            onClick={handleSave}
            className="p-2 text-gray-600 hover:text-green-600"
            title="Save Drawing"
          >
            <Save size={16} />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="canvas-container bg-gray-50">
        <Stage
          width={width}
          height={height}
          onMouseDown={handleMouseDown}
          onMousemove={handleMouseMove}
          onMouseup={handleMouseUp}
          ref={stageRef}
          className="cursor-crosshair"
        >
          <Layer>
            {lines.map((line, i) => (
              <Line
                key={i}
                points={line.points}
                stroke={line.color}
                strokeWidth={line.strokeWidth}
                tension={0.5}
                lineCap="round"
                lineJoin="round"
                globalCompositeOperation={line.globalCompositeOperation}
              />
            ))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};