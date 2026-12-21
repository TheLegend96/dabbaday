import { useId, useState, type FormEvent } from 'react';
import { BottomSheet } from './BottomSheet';

interface CreditsHelpSheetProps {
  open: boolean;
  extendedEndDate: string;
  onClose: () => void;
}

type HelpStep = 'rules' | 'contact' | 'sent';

const SUPPORT_TOPICS = ['Missing credit', 'After 9 PM request', 'Delivery issue'] as const;

export function CreditsHelpSheet({
  open,
  extendedEndDate,
  onClose,
}: CreditsHelpSheetProps) {
  const titleId = useId();
  const [step, setStep] = useState<HelpStep>('rules');
  const [topic, setTopic] = useState<(typeof SUPPORT_TOPICS)[number]>('Missing credit');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleClose = () => {
    setStep('rules');
    setError('');
    setMessage('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Add a short note so support knows which meal to check.');
      return;
    }
    setError('');
    setStep('sent');
  };

  const sheetTitle =
    step === 'rules'
      ? 'Credits & 9 PM cutoff'
      : step === 'contact'
        ? 'Contact support'
        : 'Message noted';

  const sheetSubtitle =
    step === 'rules'
      ? 'How meal credits work on DabbaDay'
      : step === 'contact'
        ? 'Usually replies within 15 min · 8 AM–10 PM'
        : 'Preview only · No real ticket was sent';

  const footer =
    step === 'rules' ? (
      <button type="button" className="btn btn-primary btn-block" onClick={handleClose}>
        Got it
      </button>
    ) : step === 'contact' ? (
      <div className="help-footer-pair">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setError('');
            setStep('rules');
          }}
        >
          Back
        </button>
        <button type="submit" form="help-support-form" className="btn btn-primary" style={{ flex: 1 }}>
          Send message
        </button>
      </div>
    ) : (
      <button type="button" className="btn btn-primary btn-block" onClick={handleClose}>
        Done
      </button>
    );

  return (
    <BottomSheet
      open={open}
      onClose={handleClose}
      title={sheetTitle}
      subtitle={sheetSubtitle}
      titleId={titleId}
      footer={footer}
    >
      {step === 'rules' && (
        <div className="help-sheet-stack">
          <div className="help-rule-list">
            <div className="help-rule-row">
              <span className="help-icon-box help-icon-box--green" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="8.5" stroke="#0e8345" strokeWidth="1.75" />
                  <path
                    d="M12 7.5V12L15 13.8"
                    stroke="#0e8345"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="help-rule-copy">
                <span className="help-rule-title">Before 9:00 PM cutoff</span>
                <span className="help-rule-desc">
                  Any meal skipped or paused before 9:00 PM the previous day qualifies for a credit.
                </span>
              </span>
            </div>

            <div className="help-rule-row">
              <span className="help-icon-box help-icon-box--green" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3.5"
                    y="5"
                    width="17"
                    height="15.5"
                    rx="3"
                    stroke="#0e8345"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M3.5 9.5H20.5M8 3.2V6.5M16 3.2V6.5M9 14.5L11.2 16.7L15.4 12.5"
                    stroke="#0e8345"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="help-rule-copy">
                <span className="help-rule-title">Added to cycle end</span>
                <span className="help-rule-desc">
                  Credits extend your subscription end date automatically (currently {extendedEndDate}). Not redeemable for cash.
                </span>
              </span>
            </div>

            <div className="help-rule-row help-rule-row--last">
              <span className="help-icon-box help-icon-box--neutral" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="5"
                    y="10.5"
                    width="14"
                    height="9.5"
                    rx="2.5"
                    stroke="#525760"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M8 10.5V8C8 5.79 9.79 4 12 4C14.21 4 16 5.79 16 8V10.5"
                    stroke="#525760"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="15.2" r="1.2" fill="#525760" />
                </svg>
              </span>
              <span className="help-rule-copy">
                <span className="help-rule-title">After 9:00 PM requests</span>
                <span className="help-rule-desc">
                  Once kitchen prep begins after 9:00 PM, meals are locked and cannot generate credits.
                </span>
              </span>
            </div>
          </div>

          {/* Clear Contact Support Ingress */}
          <button
            type="button"
            className="help-support-card"
            onClick={() => setStep('contact')}
          >
            <span className="help-icon-box help-icon-box--white" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 14V12C4.5 7.86 7.86 4.5 12 4.5C16.14 4.5 19.5 7.86 19.5 12V14"
                  stroke="#0e8345"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <rect
                  x="3.5"
                  y="13"
                  width="3.5"
                  height="6"
                  rx="1.75"
                  stroke="#0e8345"
                  strokeWidth="1.75"
                />
                <rect
                  x="17"
                  y="13"
                  width="3.5"
                  height="6"
                  rx="1.75"
                  stroke="#0e8345"
                  strokeWidth="1.75"
                />
                <path
                  d="M17 18.5C16.4 19.8 14.8 20.5 12.8 20.5H11.5"
                  stroke="#0e8345"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <span className="help-support-copy">
              <span className="help-support-title">Still need help?</span>
              <span className="help-support-sub">
                Contact support about a credit or cutoff issue
              </span>
            </span>

            <span className="help-support-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 6L15 12L9 18"
                  stroke="#171717"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      )}

      {step === 'contact' && (
        <form id="help-support-form" onSubmit={handleSubmit} className="help-contact-form" noValidate>
          <div>
            <div className="ios-section-caption">What is this about?</div>
            <div className="kenko-pill-group">
              {SUPPORT_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="kenko-pill"
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="support-message" className="field-label">
              Tell us which date or meal
            </label>
            <textarea
              id="support-message"
              className="field-textarea"
              placeholder="Example: I skipped Dec 14 dinner before 9 PM, please check the credit."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

          {error && (
            <div className="notice-box notice-box--error" role="alert">
              {error}
            </div>
          )}

          <div className="help-direct-meta">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2.5"
                stroke="#6c727f"
                strokeWidth="1.6"
              />
              <path
                d="M4 7L12 13L20 7"
                stroke="#6c727f"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Direct email: support@dabbaday.in</span>
          </div>
        </form>
      )}

      {step === 'sent' && (
        <div className="help-sent-state" role="status">
          <span className="help-sent-badge" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5L9.5 17L19 7.5"
                stroke="#0e8345"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="help-sent-title">Support request simulated</div>
          <p className="help-sent-desc">
            Topic: <strong>{topic}</strong>. In the live app, the Bellandur kitchen desk responds within 15 minutes.
          </p>
        </div>
      )}
    </BottomSheet>
  );
}
