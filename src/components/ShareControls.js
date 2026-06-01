'use client';
import { useRef, useState } from 'react';
import { useActionState } from 'react';
import { toggleShareAction, saveShareAction } from '@/app/actions';

export function ShareControls({ enabled, shareUrl, notes, contact }) {
  const formRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [state, action, pending] = useActionState(saveShareAction, {});

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <>
      <div className="card">
        <div className="spread">
          <div>
            <div className="title" style={{ fontWeight: 600 }}>Deelbare link</div>
            <div className="meta">Alleen-lezen — de ander heeft geen account nodig.</div>
          </div>
          <form ref={formRef} action={toggleShareAction}>
            <label className="switch">
              <input type="checkbox" name="enabled" defaultChecked={enabled} onChange={() => formRef.current?.requestSubmit()} />
              <span className="track" />
            </label>
          </form>
        </div>
        {enabled && shareUrl && (
          <div style={{ marginTop: 14 }}>
            <div className="input" style={{ wordBreak: 'break-all', fontSize: 13, color: 'var(--antraciet-zacht)', minHeight: 'auto', padding: '12px 14px' }}>{shareUrl}</div>
            <button type="button" className="btn btn-ghost btn-block" style={{ marginTop: 8 }} onClick={copy}>
              {copied ? 'Gekopieerd ✓' : 'Kopieer link'}
            </button>
          </div>
        )}
      </div>

      <div className="section-title">Ritme & aandachtspunten</div>
      <form action={action}>
        <div className="card">
          <div className="field">
            <label>Vrije notities <span className="muted">(voor oppas/opvang/oma)</span></label>
            <textarea name="notes" className="textarea" defaultValue={notes || ''} placeholder="bijv. eet rond 11:30 en 17:00, houdt van rustig eten aan tafel…" />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Noodcontact <span className="muted">(optioneel)</span></label>
            <input name="contact" className="input" defaultValue={contact || ''} placeholder="bijv. Mama — 06 12 34 56 78" />
          </div>
        </div>
        <button className="btn btn-primary btn-block" style={{ marginTop: 14 }} disabled={pending}>
          {pending ? 'Bezig…' : state?.ok ? 'Opgeslagen ✓' : 'Opslaan'}
        </button>
      </form>
    </>
  );
}
