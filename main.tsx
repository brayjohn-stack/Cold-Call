import React, { useState } from 'react';
import { useAppStore } from '../store/AppStore';

interface Props {
  tag: string; // small eyebrow label, e.g. "Primary question"
  text: string;
  onFinished: () => void;
  finishedLabel?: string;
}

// Enforces rule: after a question, show a large "Let Them Talk" button, then
// require "They Finished" before advancing — never auto-chain another line.
export const AskQuestion: React.FC<Props> = ({ tag, text, onFinished, finishedLabel }) => {
  const { recordQuestion, recordAnswer } = useAppStore();
  const [asked, setAsked] = useState(false);

  return (
    <div>
      <div className="speak-line-tag">{tag}</div>
      <div className="speak-line">{text}</div>
      {!asked ? (
        <button
          className="btn btn-amber"
          onClick={() => {
            recordQuestion();
            setAsked(true);
          }}
        >
          I asked this — Let Them Talk
        </button>
      ) : (
        <div className="listen-block">
          <div className="listen-icon">{'\u{1F442}'}</div>
          <div className="listen-reminder">Stop talking. Let them finish. Listen for the real answer.</div>
          <button
            className="btn btn-primary"
            onClick={() => {
              recordAnswer();
              onFinished();
            }}
          >
            {finishedLabel || 'They Finished'}
          </button>
        </div>
      )}
    </div>
  );
};
