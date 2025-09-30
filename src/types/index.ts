export interface ReferenceImage {
  id: string;
  url: string;
  category: string;
  title: string;
  width: number;
  height: number;
}

export interface DrawingTool {
  id: string;
  name: string;
  icon: string;
  size: number;
  color: string;
  opacity: number;
}

export interface TimerSettings {
  duration: number; // in seconds
  isActive: boolean;
  remainingTime: number;
}

export interface DrawingSession {
  id: string;
  referenceImage: ReferenceImage;
  duration: number;
  startTime: Date;
  endTime?: Date;
  drawing?: string; // base64 encoded image
}

export type ToolType = 'brush' | 'pencil' | 'eraser' | 'marker';
export type Category = 'figure' | 'animals' | 'objects' | 'hands' | 'all';