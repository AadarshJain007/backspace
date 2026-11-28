import { useEffect, useRef, useState } from 'react';
import './OsWindow.css';

function OsWindow({
  title,
  icon,
  initialPos,
  zIndex,
  onFocus,
  onClose,
  children,
}) {
  const winRef = useRef(null);
  const [pos, setPos] = useState(initialPos || { x: 140, y: 72 });
  const dragRef = useRef({ active: false, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current.active) return;
      setPos({
        x: Math.max(8, e.clientX - dragRef.current.offsetX),
        y: Math.max(8, e.clientY - dragRef.current.offsetY),
      });
    };
    const onUp = () => {
      dragRef.current.active = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  const startDrag = (e) => {
    onFocus();
    if (e.target.closest('button') || !winRef.current) return;
    const rect = winRef.current.getBoundingClientRect();
    dragRef.current = {
      active: true,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
  };

  return (
    <section
      ref={winRef}
      className="os-subwindow"
      style={{ left: `${pos.x}px`, top: `${pos.y}px`, zIndex }}
      onMouseDown={onFocus}
      role="dialog"
      aria-label={title}
    >
      <header className="os-titlebar" onMouseDown={startDrag}>
        <div className="os-titlebar-left">
          <div className="os-traffic-lights" aria-hidden="true">
            <button
              type="button"
              className="os-tl os-tl-close"
              onClick={onClose}
              title="Close"
            />
          </div>
          <span aria-hidden="true">{icon || '📄'}</span>
          <span className="os-titlebar-text">{title}</span>
        </div>

        <div className="os-win-controls">
          <button
            type="button"
            className="os-win-btn os-win-btn-close"
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            ×
          </button>
        </div>
      </header>

      <div className="os-subwindow-body">{children}</div>
    </section>
  );
}

export default OsWindow;
