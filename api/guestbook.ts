/**
 * Serverless Guestbook Endpoint (Web Standard Request/Response handler)
 * Works on Vercel Edge/Functions (or easily adapted for Netlify/Cloudflare Workers).
 *
 * Keeps TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID safely on the server so
 * paying clients' bot tokens are never exposed in the browser bundle.
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getEnv(name: string): string | undefined {
  const g = globalThis as { process?: { env?: Record<string, string | undefined> } };
  return g.process?.env?.[name];
}

export async function POST(request: Request): Promise<Response> {
  const botToken = getEnv('TELEGRAM_BOT_TOKEN');
  const chatId = getEnv('TELEGRAM_CHAT_ID');

  if (!botToken || !chatId) {
    return new Response(
      JSON.stringify({ error: 'Server guestbook credentials are not configured.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let name = '';
    let message = '';
    let couple = 'The Couple';
    let photo: Blob | null = null;
    let photoName = 'wedding_photo.jpg';

    if (contentType.includes('multipart/form-data')) {
      const incoming = await request.formData();
      name = String(incoming.get('name') ?? '').trim();
      message = String(incoming.get('message') ?? '').trim();
      couple = String(incoming.get('couple') ?? 'The Couple').trim();
      const uploaded = incoming.get('photo');
      if (uploaded instanceof File) {
        photo = uploaded;
        photoName = uploaded.name || photoName;
      }
    } else {
      const body = (await request.json()) as {
        name?: string;
        message?: string;
        couple?: string;
      };
      name = String(body.name ?? '').trim();
      message = String(body.message ?? '').trim();
      couple = String(body.couple ?? 'The Couple').trim();
    }

    if (!name || (!message && !photo)) {
      return new Response(
        JSON.stringify({ error: 'Name and either a message or photo are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (photo) {
      let caption = `💍 <b>New Wedding Wish &amp; Photo for ${escapeHtml(couple)}!</b>\n\n👤 <b>From:</b> ${escapeHtml(name)}`;
      if (message) {
        caption += `\n💌 <b>Message:</b>\n<i>"${escapeHtml(message)}"</i>`;
      }
      caption += `\n\n📅 <b>Sent:</b> ${dateStr}`;

      const isCaptionTooLong = caption.length > 1000;
      const photoCaption = isCaptionTooLong
        ? `💍 <b>Photo for ${escapeHtml(couple)}!</b>\n👤 <b>From:</b> ${escapeHtml(name)}\n📅 <b>Sent:</b> ${dateStr}`
        : caption;

      const formData = new FormData();
      formData.append('chat_id', chatId);
      formData.append('photo', photo, photoName);
      formData.append('caption', photoCaption);
      formData.append('parse_mode', 'HTML');

      const photoRes = await fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
        method: 'POST',
        body: formData,
      });

      if (!photoRes.ok) {
        return new Response(
          JSON.stringify({ error: 'Failed to deliver photo to Telegram.' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (isCaptionTooLong && message) {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `💌 <b>Full Message from ${escapeHtml(name)}:</b>\n\n<i>"${escapeHtml(message)}"</i>`,
            parse_mode: 'HTML',
          }),
        });
      }
    } else {
      const htmlText = `💍 <b>New Wedding Wish for ${escapeHtml(couple)}!</b>\n\n👤 <b>From:</b> ${escapeHtml(name)}\n💌 <b>Message:</b>\n<i>"${escapeHtml(message)}"</i>\n\n📅 <b>Sent:</b> ${dateStr}`;

      const textRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlText,
          parse_mode: 'HTML',
        }),
      });

      if (!textRes.ok) {
        return new Response(
          JSON.stringify({ error: 'Failed to deliver message to Telegram.' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Unexpected error while sending wish.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
