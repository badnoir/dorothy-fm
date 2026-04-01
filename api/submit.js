// api/submit.js — Vercel serverless function
// Receives form submissions, sends notification email via Resend
// To activate: add RESEND_API_KEY to your Vercel environment variables

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    name, email, pronouns, location, links,
    format, title, mediaUrl, runtime,
    description, themes, languages, contentNotes,
    publishedBefore, howFound, anything,
    // playlist-specific
    playlistTitle, playlistTracks, playlistVibe, playlistContext
  } = req.body;

  // Basic validation
  if (!name || !email || !format) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // -- Send notification email via Resend (https://resend.com — free tier: 3k emails/mo)
  // Uncomment and add your RESEND_API_KEY + TO_EMAIL in Vercel env vars to activate
  /*
  const { Resend } = await import('resend');
  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: 'submissions@dorothy.fm',
    to: process.env.TO_EMAIL || 'submit@dorothy.fm',
    subject: `[dorothyfm] new ${format} submission from ${name}`,
    text: `
New submission received on dorothyfm.

— WHO —
Name: ${name}
Email: ${email}
Pronouns: ${pronouns || '—'}
Location: ${location || '—'}
Links: ${links || '—'}

— SUBMISSION —
Format: ${format}
Title: ${title || playlistTitle || '—'}
Media URL: ${mediaUrl || '—'}
Runtime: ${runtime || '—'}

— CONTENT —
Description: ${description || '—'}
Themes: ${Array.isArray(themes) ? themes.join(', ') : themes || '—'}
Languages: ${languages || '—'}
Content notes: ${contentNotes || '—'}
Published before: ${publishedBefore || '—'}

${playlistTracks ? `— PLAYLIST —\n${playlistTracks.map((t,i) => `${i+1}. ${t.title} — ${t.artist}${t.note ? ` (${t.note})` : ''}`).join('\n')}` : ''}

— META —
How found: ${howFound || '—'}
Notes: ${anything || '—'}
    `.trim()
  });
  */

  // For now: log to Vercel function logs (visible in your Vercel dashboard)
  console.log('SUBMISSION:', JSON.stringify({
    name, email, format, title: title || playlistTitle,
    timestamp: new Date().toISOString()
  }));

  return res.status(200).json({ ok: true });
}
