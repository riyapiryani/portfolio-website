import { useEffect, useState } from 'react';
import { GUESTBOOK_URL } from './data.js';

const drinks = [
  { id: 'latte', name: 'iOS latte', color: '#f6d77c' },
  { id: 'cortado', name: 'web cortado', color: '#f8c3b8' },
  { id: 'coldbrew', name: 'cold brew', color: '#c5e0d0' },
];
const colorOf = (id) => (drinks.find((d) => d.id === id) || drinks[0]).color;

export default function GuestBook() {
  const [notes, setNotes] = useState(null);
  const [failed, setFailed] = useState(false);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [drink, setDrink] = useState('latte');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch(GUESTBOOK_URL)
      .then((r) => r.json())
      .then((data) => setNotes(data.notes))
      .catch(() => setFailed(true));
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!note.trim()) { setStatus('write a little something first'); return; }
    setSending(true);
    setStatus('pinning…');
    try {
      // A plain form body avoids a preflight request, which Apps Script cannot answer.
      const r = await fetch(GUESTBOOK_URL, { method: 'POST', body: new URLSearchParams({ name, note, drink, website }) });
      const data = await r.json();
      if (!data.ok) {
        setStatus(data.reason === 'link' ? 'no links, please' : 'that didn’t go through. please try again later.');
        setSending(false);
        return;
      }
      // Show it straight away. A bot that filled the hidden field gets nothing added.
      if (!website) setNotes((old) => [{ name: name.trim(), note: note.trim(), drink }, ...(old || [])]);
      setNote('');
      setStatus('thank you! your note is on the wall.');
    } catch {
      setStatus('that didn’t go through. please try again later.');
    }
    setSending(false);
  };

  return (
    <div className="gb">
      <form className="gb-form" onSubmit={send}>
        <label>your name (optional)<input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
        <label>your note<textarea rows="3" value={note} maxLength={180} placeholder="say hi, recommend a cafe…" onChange={(e) => setNote(e.target.value)} /></label>
        <input className="gb-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <div className="gb-drinks" role="group" aria-label="pick your order">
          {drinks.map((d) => (
            <button key={d.id} type="button" aria-pressed={drink === d.id} style={{ background: d.color }} onClick={() => setDrink(d.id)}>{d.name}</button>
          ))}
        </div>
        <button type="submit" className="gb-send" disabled={sending}>pin my note</button>
        <div role="status">{status}</div>
      </form>
      <div className="gb-wall">
        {failed && <div className="gb-empty">the wall couldn’t load. try again later.</div>}
        {!failed && notes === null && <div className="gb-empty">fetching notes…</div>}
        {notes && notes.length === 0 && <div className="gb-empty">no notes yet. be the first ♡</div>}
        {notes && notes.map((n, i) => (
          <div key={i} className="gb-note" style={{ background: colorOf(n.drink), transform: `rotate(${(i % 3) - 1.5}deg)` }}>
            <p>{n.note}</p><small>— {n.name || 'a friendly stranger'}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
