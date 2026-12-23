import { useId } from 'react';
import { ExportSquare, Refresh2 } from 'iconsax-reactjs';
import type { CutoffMode, NetworkMode } from '../types/meal';
import type { DeliveryStage } from './LiveTrackerSheet';
import { BottomSheet } from './BottomSheet';

const FIGMA_CASE_STUDY_URL =
  'https://www.figma.com/proto/ZGi8FQOpS0zqqTPE5LL3Ty/Kiwi-assignment?node-id=82-51451&t=rDjOPFghM5copRt1-1&scaling=min-zoom&content-scaling=fixed&page-id=82%3A46219&starting-point-node-id=82%3A51451';
const GITHUB_REPO_URL = 'https://github.com/TheLegend96/dabbaday';

interface DemoControlsSheetProps {
  open: boolean;
  cutoffMode: CutoffMode;
  networkMode: NetworkMode;
  deliveryStage: DeliveryStage;
  onToggleCutoff: () => void;
  onToggleNetwork: () => void;
  onChangeStage: (stage: DeliveryStage) => void;
  onPreviewLoading: () => void;
  onReset: () => void;
  onClose: () => void;
}

export function DemoControlsSheet({
  open,
  cutoffMode,
  networkMode,
  deliveryStage,
  onToggleCutoff,
  onToggleNetwork,
  onChangeStage,
  onPreviewLoading,
  onReset,
  onClose,
}: DemoControlsSheetProps) {
  const titleId = useId();

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Prototype controls"
      subtitle="Local simulation states"
      titleId={titleId}
      footer={
        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
          Done
        </button>
      }
    >
      <div className="ios-group">
        <div className="ios-group-row">
          <div>
            <div className="ios-row-title">Past 9 PM cutoff</div>
            <div className="ios-row-sub">Locks tomorrow's lunch & dinner</div>
          </div>
          <button
            type="button"
            role="switch"
            className="switch-btn"
            aria-checked={cutoffMode === 'after_cutoff'}
            aria-label="Simulate past 9 PM cutoff"
            onClick={onToggleCutoff}
          >
            <span className="switch-thumb" />
          </button>
        </div>

        <div className="ios-group-row">
          <div>
            <div className="ios-row-title">Simulate save error</div>
            <div className="ios-row-sub">Tests failure & retry state in meal sheet</div>
          </div>
          <button
            type="button"
            role="switch"
            className="switch-btn"
            aria-checked={networkMode === 'error'}
            aria-label="Simulate save error"
            onClick={onToggleNetwork}
          >
            <span className="switch-thumb" />
          </button>
        </div>
      </div>

      <div>
        <div className="ios-section-caption">Tonight's delivery stage</div>
        <div className="segmented-control" style={{ width: '100%' }}>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={deliveryStage === 'preparing'}
            onClick={() => onChangeStage('preparing')}
          >
            Preparing
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={deliveryStage === 'delivering'}
            onClick={() => onChangeStage('delivering')}
          >
            On the way
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={deliveryStage === 'delivered'}
            onClick={() => onChangeStage('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>

      <div className="ios-group">
        <button
          type="button"
          className="ios-group-btn"
          onClick={() => {
            onClose();
            onPreviewLoading();
          }}
        >
          <span className="ios-row-title">Preview loading skeletons</span>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)' }}>Run</span>
        </button>

        <button
          type="button"
          className="ios-group-btn"
          onClick={() => {
            onReset();
            onClose();
          }}
        >
          <span className="ios-row-title" style={{ color: '#c22e24' }}>
            Reset prototype data
          </span>
          <Refresh2 size={17} color="#c22e24" variant="Linear" aria-hidden="true" />
        </button>
      </div>

      <div>
        <div className="ios-section-caption">Case study links</div>
        <div className="demo-cta-stack">
          <a
            href={FIGMA_CASE_STUDY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary demo-cta-btn"
          >
            <span>Open Figma Case Study Deck</span>
            <ExportSquare size={16} variant="Linear" aria-hidden="true" />
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary demo-cta-btn"
          >
            <span>Open GitHub Repository</span>
            <ExportSquare size={16} variant="Linear" aria-hidden="true" />
          </a>
        </div>
      </div>
    </BottomSheet>
  );
}
