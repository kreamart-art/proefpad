'use client';
import { useEffect, useMemo, useState } from 'react';
import { useActionState } from 'react';
import Link from 'next/link';
import { logHapjeAction } from '@/app/actions';
import { reactionFeedback, allergenMilestone, REACTION_KIND_LABELS } from '@/lib/guidance';
import { IconSearch, IconCheck, IconCamera, IconPlus } from '@/components/icons';

const POPULAIR = ['broccoli', 'banaan', 'wortel', 'appel', 'avocado', 'havermout'];

function downscale(file, cb) {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const max = 900;
    let { width, height } = img;
    if (width > max || height > max) {
      const s = max / Math.max(width, height);
      width = Math.round(width * s);
      height = Math.round(height * s);
    }
    const c = document.createElement('canvas');
    c.width = width; c.height = height;
    c.getContext('2d').drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(url);
    try { cb(c.toDataURL('image/jpeg', 0.7)); } catch { cb(null); }
  };
  img.onerror = () => { URL.revokeObjectURL(url); cb(null); };
  img.src = url;
}

export function LogForm({ foods, allergenNames, preselect }) {
  const [state, action, pending] = useActionState(logHapjeAction, {});
  const [choice, setChoice] = useState(null); // {type:'catalog',food} | {type:'free',name}
  const [query, setQuery] = useState('');
  const [reaction, setReaction] = useState('geen');
  const [photo, setPhoto] = useState(null);
  const [when, setWhen] = useState('');

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setWhen(d.toISOString().slice(0, 16));
    if (preselect) {
      const f = foods.find((x) => x.id === preselect);
      if (f) setChoice({ type: 'catalog', food: f });
    }
  }, [preselect, foods]);

  const matches = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return foods.filter((f) => POPULAIR.includes(f.id));
    return foods.filter((f) => f.name.toLowerCase().includes(q)).slice(0, 8);
  }, [query, foods]);

  // Bevestiging na het loggen
  if (state?.ok) {
    const fb = reactionFeedback(state.reaction, state.foodName);
    return (
      <main className="screen">
        <div style={{ height: 28 }} />
        <div className="center">
          <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--salie-tint)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
            <IconCheck width={40} height={40} style={{ color: 'var(--salie-donker)' }} />
          </div>
          <h1>Hapje vastgelegd</h1>
          <p className="muted mt-s">{state.foodName} staat op het pad.</p>
        </div>

        {state.milestone && (
          <div className="reassure info mt" style={{ marginTop: 18 }}>
            <strong>Mijlpaal 🌱</strong>
            {allergenMilestone(state.milestone)}
          </div>
        )}

        <div className={`reassure ${fb.tone} mt`}>
          <strong>{fb.title}</strong>
          {fb.body}
        </div>

        <div className="stack mt" style={{ marginTop: 22 }}>
          <Link href="/home" className="btn btn-primary btn-block btn-lg">Naar home</Link>
          <a href="/loggen" className="btn btn-outline btn-block">Nog een hapje</a>
        </div>
      </main>
    );
  }

  const chosen = choice
    ? choice.type === 'catalog' ? choice.food.name : choice.name
    : '';
  const chosenAllergen = choice?.type === 'catalog' ? choice.food.allergen_group : null;

  return (
    <main className="screen">
      <h1 style={{ marginTop: 6 }}>Hapje loggen</h1>
      <p className="muted mt-s">Wat proefde je kindje? In een paar tikken klaar.</p>

      {state?.error && <div className="error mt">{state.error}</div>}

      <form action={action} className="mt">
        {/* Verborgen velden die de keuze doorgeven */}
        <input type="hidden" name="foodId" value={choice?.type === 'catalog' ? choice.food.id : ''} />
        <input type="hidden" name="foodName" value={chosen} />
        <input type="hidden" name="reaction" value={reaction} />
        <input type="hidden" name="loggedAt" value={when} />
        {photo && <input type="hidden" name="photo" value={photo} />}

        {/* 1. Voedingsmiddel kiezen */}
        <div className="field">
          <label>Voedingsmiddel</label>
          {choice ? (
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="grow" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {choice.type === 'catalog' && choice.food.emoji && <span className="emoji">{choice.food.emoji}</span>}
                <div>
                  <div className="title">{chosen}</div>
                  {chosenAllergen && <span className="chip allergeen" style={{ marginTop: 4 }}>Allergeen: {allergenNames[chosenAllergen]}</span>}
                </div>
              </div>
              <button type="button" className="danger-link" style={{ color: 'var(--salie-donker)' }} onClick={() => { setChoice(null); setQuery(''); }}>
                Wijzig
              </button>
            </div>
          ) : (
            <>
              <div style={{ position: 'relative' }}>
                <IconSearch width={20} height={20} style={{ position: 'absolute', left: 14, top: 16, color: 'var(--grijs)' }} />
                <input
                  className="input" style={{ paddingLeft: 42 }} value={query}
                  onChange={(e) => setQuery(e.target.value)} placeholder="Zoek of typ een hapje…"
                  autoComplete="off"
                />
              </div>
              <div className="list" style={{ marginTop: 10 }}>
                {matches.map((f) => (
                  <button type="button" key={f.id} className="row link" onClick={() => setChoice({ type: 'catalog', food: f })}>
                    <span className="emoji">{f.emoji || '🥄'}</span>
                    <div className="grow" style={{ textAlign: 'left' }}>
                      <div className="title">{f.name}</div>
                      {f.allergen_group && <div className="meta">Allergeen: {allergenNames[f.allergen_group]}</div>}
                    </div>
                  </button>
                ))}
                {query.trim() && !matches.some((m) => m.name.toLowerCase() === query.toLowerCase()) && (
                  <button type="button" className="row link" onClick={() => setChoice({ type: 'free', name: query.trim() })}>
                    <span className="emoji"><IconPlus width={18} height={18} /></span>
                    <div className="grow" style={{ textAlign: 'left' }}>
                      <div className="title">“{query.trim()}” vastleggen</div>
                      <div className="meta">Iets anders dat niet in de lijst staat</div>
                    </div>
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* 2. Wanneer */}
        <div className="field">
          <label htmlFor="loggedAt">Wanneer</label>
          <input id="loggedAt" className="input" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
        </div>

        {/* 3. Reactie */}
        <div className="field">
          <label>Reactie</label>
          <div className="segment">
            {[
              ['geen', 'Geen', 'alles prima'],
              ['mild', 'Mild', 'iets opgemerkt'],
              ['opvallend', 'Opvallend', 'duidelijk merkbaar'],
            ].map(([val, lbl, sub]) => (
              <div className="seg-option" key={val}>
                <input type="radio" id={`r-${val}`} name="reaction-ui" checked={reaction === val} onChange={() => setReaction(val)} />
                <label htmlFor={`r-${val}`}>{lbl}<span className="sub">{sub}</span></label>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Details bij mild/opvallend */}
        {reaction !== 'geen' && (
          <div className="card" style={{ background: 'var(--salie-tint)', boxShadow: 'none' }}>
            <div className="field" style={{ marginBottom: 12 }}>
              <label>Wat viel op? <span className="muted">(optioneel)</span></label>
              <div className="segment">
                {Object.entries(REACTION_KIND_LABELS).map(([val, lbl]) => (
                  <div className="seg-option" key={val}>
                    <input type="radio" id={`k-${val}`} name="reactionKind" value={val} />
                    <label htmlFor={`k-${val}`}>{lbl}</label>
                  </div>
                ))}
              </div>
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="note">Notitie <span className="muted">(optioneel)</span></label>
              <textarea id="note" name="reactionNote" className="textarea" placeholder="bijv. wat rode wangen, ging na een uurtje vanzelf over" />
            </div>
          </div>
        )}

        {/* 5. Foto */}
        <div className="field mt">
          <label>Foto <span className="muted">(optioneel)</span></label>
          {photo ? (
            <div className="row" style={{ justifyContent: 'space-between' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover' }} />
              <span className="grow muted" style={{ fontSize: 13 }}>Foto toegevoegd</span>
              <button type="button" className="danger-link" onClick={() => setPhoto(null)}>Verwijder</button>
            </div>
          ) : (
            <label className="btn btn-outline btn-block" style={{ cursor: 'pointer' }}>
              <IconCamera width={20} height={20} /> Foto toevoegen
              <input type="file" accept="image/*" capture="environment" hidden onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) downscale(f, (d) => d && setPhoto(d));
              }} />
            </label>
          )}
        </div>

        <button className="btn btn-primary btn-block btn-lg mt" disabled={pending || !choice}>
          {pending ? 'Bezig…' : 'Hapje vastleggen'}
        </button>
        {!choice && <p className="hint center mt-s">Kies eerst een hapje.</p>}
      </form>
    </main>
  );
}
