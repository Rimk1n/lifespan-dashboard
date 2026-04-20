import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DraggableWidgetProps {
  title: string;
  children: React.ReactNode;
  defaultWidth?: number;
  defaultHeight?: number;
  defaultPosition?: { x: number; y: number };
  minWidth?: number;
  minHeight?: number;
}

export function DraggableWidget({ 
  title, 
  children, 
  defaultWidth = 400, 
  defaultHeight = 300,
  defaultPosition = { x: 0, y: 0 },
  minWidth = 250,
  minHeight = 200
}: DraggableWidgetProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [position, setPosition] = useState(defaultPosition);
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  
  const dragStart = useRef({ x: 0, y: 0, posX: 0, posY: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleDragStart = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.no-drag')) return;
    setIsDragging(true);
    dragStart.current = { 
      x: e.clientX, 
      y: e.clientY, 
      posX: position.x, 
      posY: position.y 
    };
    e.preventDefault();
  }, [position.x, position.y]);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = { 
      x: e.clientX, 
      y: e.clientY, 
      width: size.width, 
      height: size.height 
    };
    e.preventDefault();
  }, [size.width, size.height]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStart.current.x;
        const deltaY = e.clientY - dragStart.current.y;
        const newX = Math.max(-200, dragStart.current.posX + deltaX);
        const newY = Math.max(-200, dragStart.current.posY + deltaY);
        setPosition({ x: newX, y: newY });
      }
      if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        const newWidth = Math.max(minWidth, resizeStart.current.width + deltaX);
        const newHeight = Math.max(minHeight, resizeStart.current.height + deltaY);
        setSize({ width: newWidth, height: newHeight });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, minWidth, minHeight]);

  const toggleExpand = () => {
    if (isExpanded) {
      setSize({ width: defaultWidth, height: defaultHeight });
    }
    setIsExpanded(!isExpanded);
  };

  const contentHeight = size.height - 50;

  return (
    <motion.div
      ref={widgetRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        x: position.x,
        y: position.y,
        width: isExpanded ? '100%' : size.width,
        height: isExpanded ? '100%' : size.height,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute bg-[#1a1a24] rounded-2xl border border-[#2e2e3a] overflow-hidden shadow-xl"
      style={{ 
        minWidth: minWidth, 
        minHeight: minHeight,
        zIndex: isDragging || isResizing ? 100 : 1,
      }}
    >
      <div 
        className={`flex items-center justify-between px-4 py-3 cursor-move bg-[#12121a]/50 border-b border-[#2e2e3a] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleDragStart}
      >
        <h3 className="text-sm font-semibold text-[#f8fafc] select-none">{title}</h3>
        <div className="flex items-center gap-2 no-drag">
          <button
            onClick={toggleExpand}
            className="p-1 text-[#64748b] hover:text-[#f8fafc] transition-colors"
            title={isExpanded ? 'Свернуть' : 'На весь экран'}
          >
            {isExpanded ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 11l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 text-[#64748b] hover:text-[#f8fafc] transition-colors"
            title={isCollapsed ? 'Развернуть' : 'Свернуть'}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isCollapsed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: contentHeight, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-auto"
            style={{ height: contentHeight }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      {!isCollapsed && !isExpanded && (
        <div 
          className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize no-drag hover:text-[#a855f7]"
          onMouseDown={handleResizeStart}
          onClick={(e) => e.stopPropagation()}
        >
          <svg className="w-5 h-5 text-[#64748b]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 22H20V20H22V22ZM22 18H20V16H22V18ZM18 22H16V20H18V22ZM22 14H20V12H22V14ZM18 18H16V16H18V18ZM14 22H12V20H14V22Z" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}