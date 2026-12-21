import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Add } from 'iconsax-reactjs';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  titleId: string;
  headerRight?: ReactNode;
  footer?: ReactNode;
  lockedDismiss?: boolean;
  heroTop?: ReactNode;
  topLayerSlot?: ReactNode;
  children: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  titleId,
  headerRight,
  footer,
  lockedDismiss = false,
  heroTop,
  topLayerSlot,
  children,
}: BottomSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef<number | null>(null);
  const dragStartTime = useRef<number>(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setDragY(0);
      setIsDragging(false);
      dragStartY.current = null;
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: globalThis.PointerEvent) => {
      const surface = dialog.querySelector('.toing-sheet-surface');
      const r = (surface ?? dialog).getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onDown = (e: globalThis.PointerEvent) => {
      if ((e.target as HTMLElement).closest('.toing-float-close')) return;
      pressedOutside = isOutside(e);
    };
    const onUp = (e: globalThis.PointerEvent) => {
      if ((e.target as HTMLElement).closest('.toing-float-close')) return;
      if (pressedOutside && isOutside(e) && !lockedDismiss) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [lockedDismiss]);

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    if (lockedDismiss) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartY.current = e.clientY;
    dragStartTime.current = performance.now();
    setIsDragging(true);
  };

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const delta = e.clientY - dragStartY.current;
    const nextY = delta < 0 ? Math.max(-14, delta * 0.22) : delta;
    setDragY(nextY);
  };

  const handleDragEnd = () => {
    if (dragStartY.current === null) return;
    const elapsed = Math.max(1, performance.now() - dragStartTime.current);
    const velocity = dragY / elapsed;
    dragStartY.current = null;
    setIsDragging(false);

    if ((dragY > 110 || velocity > 0.55) && !lockedDismiss) {
      setDragY(0);
      dialogRef.current?.close();
    } else {
      setDragY(0);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="toing-dialog"
      aria-labelledby={titleId}
      style={{
        transform: dragY !== 0 ? `translateY(${dragY}px)` : undefined,
        transition: isDragging ? 'none' : undefined,
      }}
      {...({ closedby: lockedDismiss ? 'none' : 'any' } as Record<string, string>)}
    >
      {/* Swiggy Toing Signature: Floating Dark Circular Close Button Centered Above Sheet */}
      <div className="toing-close-dock">
        <button
          type="button"
          className="toing-float-close"
          onClick={() => !lockedDismiss && dialogRef.current?.close()}
          aria-label="Close"
          disabled={lockedDismiss}
        >
          <Add
            size={22}
            variant="Linear"
            style={{ transform: 'rotate(45deg)' }}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Pure White Bottom Sheet Surface */}
      <div className="toing-sheet-surface">
        {heroTop ? (
          <div
            className="toing-hero-drag"
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
          >
            {heroTop}
          </div>
        ) : (
          <div
            className="toing-sheet-head"
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
          >
            <div className="toing-head-row">
              <div style={{ minWidth: 0 }}>
                {title && (
                  <h1 id={titleId} className="toing-sheet-title">
                    {title}
                  </h1>
                )}
                {subtitle && <div className="toing-sheet-sub">{subtitle}</div>}
              </div>
              {headerRight ?? null}
            </div>
          </div>
        )}

        <div className="toing-sheet-body">{children}</div>

        {footer && <div className="toing-sheet-footer">{footer}</div>}
      </div>

      {topLayerSlot}
    </dialog>
  );
}
