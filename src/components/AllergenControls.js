'use client';
import { useRef } from 'react';
import { setAllergenStatusAction } from '@/app/actions';
import { STATUS_LABELS } from '@/lib/guidance';

const OPTS = ['nog_niet', 'geintroduceerd', 'onderhouden'];

// Driestandschakelaar die de status meteen server-side opslaat.
export function AllergenControls({ allergenKey, status }) {
  const ref = useRef(null);
  return (
    <form ref={ref} action={setAllergenStatusAction} className="segment statusseg" style={{ marginTop: 12 }}>
      <input type="hidden" name="key" value={allergenKey} />
      {OPTS.map((o) => (
        <div className="seg-option" key={o}>
          <input
            type="radio" id={`${allergenKey}-${o}`} name="status" value={o}
            defaultChecked={status === o}
            onChange={() => ref.current?.requestSubmit()}
          />
          <label htmlFor={`${allergenKey}-${o}`}>{STATUS_LABELS[o]}</label>
        </div>
      ))}
    </form>
  );
}
