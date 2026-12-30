import { useEffect, useState } from 'react';

export default function TicketPreview() {
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const res = await fetch('/api/tickets/preview');
      if (!res.ok) throw new Error();
      setTicket(await res.json());
      setError('');
    } catch {
      setError('Could not reach the server. Is it running?');
    }
  }
  useEffect(() => { load(); }, []);

  return (
    <main className="mx-auto max-w-xl p-4 text-center">
      <h1 className="my-4 text-3xl font-bold">Housie</h1>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid grid-cols-9 gap-1">
        {ticket?.grid.flat().map((n, i) => (
          <div key={i} className={`flex aspect-square items-center justify-center rounded font-semibold ${n ? 'bg-amber-200 text-black' : 'bg-gray-100'}`}>{n}</div>
        ))}
      </div>
      <button onClick={load} className="mt-4 rounded bg-indigo-600 px-4 py-2 text-white">New ticket</button>
    </main>
  );
}
