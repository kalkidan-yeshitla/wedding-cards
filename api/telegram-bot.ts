/**
 * Vowly Digital — Stateless Serverless Telegram Bot Webhook
 * Works out of the box on Vercel Functions alongside api/guestbook.ts.
 *
 * Security:
 * - Validates X-Telegram-Bot-Api-Secret-Token against TELEGRAM_WEBHOOK_SECRET.
 * - Reads all secrets/IDs exclusively from server-side environment variables.
 * - Escapes user text safely before rendering HTML messages.
 * - Restricts /post channel publishing exclusively to TELEGRAM_ADMIN_CHAT_ID.
 */

// #region Types & Constants
type BotLang = 'en' | 'am';

interface TgUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TgChat {
  id: number;
  type: string;
}

interface TgMessage {
  message_id: number;
  chat: TgChat;
  from?: TgUser;
  text?: string;
}

interface TgCallbackQuery {
  id: string;
  from: TgUser;
  data?: string;
  message?: TgMessage;
}

interface TgUpdate {
  message?: TgMessage;
  callback_query?: TgCallbackQuery;
}

interface InlineButton {
  text: string;
  callback_data?: string;
  url?: string;
}

interface BotEnv {
  botToken: string;
  adminChatId: string;
  channelId: string;
  webhookSecret: string;
  demoUrl: string;
}

const TIER_LABELS: Record<string, { en: string; am: string }> = {
  ess: { en: 'Essential', am: 'መሠረታዊ (Essential)' },
  sig: { en: 'Signature', am: 'ሲግኔቸር (Signature)' },
  pre: { en: 'Premier', am: 'ፕሪሚየር (Premier)' },
};

const LANG_LABELS: Record<string, { en: string; am: string }> = {
  en: { en: 'English', am: 'እንግሊዝኛ' },
  am: { en: 'Amharic', am: 'አማርኛ' },
  bo: { en: 'English + Amharic', am: 'EN + አማርኛ' },
};

const CAL_LABELS: Record<string, { en: string; am: string }> = {
  gr: { en: 'Gregorian', am: 'ግሪጎሪያን' },
  et: { en: 'Ethiopian', am: 'የኢትዮጵያ' },
  du: { en: 'Dual Calendar', am: 'ድርብ ካሌንደር' },
};

const THEME_LABELS: Record<string, { en: string; am: string }> = {
  li: { en: 'Light Only', am: 'ብርሃን ብቻ' },
  da: { en: 'Dark Only', am: 'ጨለማ ብቻ' },
  bo: { en: 'Both + Toggle', am: 'ሁለቱም (Toggle)' },
};
// #endregion

// #region Environment & Safe Formatting Helpers
function getEnv(name: string): string {
  const g = globalThis as {
    process?: { env?: Record<string, string | undefined> };
  };
  return (g.process?.env?.[name] ?? '').trim();
}

function readBotEnv(): BotEnv {
  return {
    botToken: getEnv('TELEGRAM_BOT_TOKEN'),
    adminChatId: getEnv('TELEGRAM_ADMIN_CHAT_ID'),
    channelId: getEnv('TELEGRAM_CHANNEL_ID'),
    webhookSecret: getEnv('TELEGRAM_WEBHOOK_SECRET'),
    demoUrl: getEnv('PUBLIC_DEMO_URL'),
  };
}

function escapeHtmlSafe(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function pick(lang: BotLang, en: string, am: string): string {
  return lang === 'am' ? am : en;
}

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function formatUserIdentity(user?: TgUser): string {
  if (!user) return 'Guest';
  const full = `${user.first_name ?? ''} ${user.last_name ?? ''}`.trim();
  const safeName = escapeHtmlSafe(full || 'Guest');
  const handle = user.username ? ` (@${escapeHtmlSafe(user.username)})` : '';
  return `${safeName}${handle}`;
}

function labelFor(
  map: Record<string, { en: string; am: string }>,
  code: string,
  lang: BotLang
): string {
  return map[code]?.[lang] ?? code;
}
// #endregion

// #region Telegram API Call Helpers
async function tgCall(
  botToken: string,
  method: string,
  body: Record<string, unknown>
): Promise<boolean> {
  const apiHost = 'api.telegram.org';
  const endpoint = `https://${apiHost}/bot${botToken}/${method}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.ok;
}

async function sendText(
  botToken: string,
  chatId: number | string,
  text: string,
  keyboard?: InlineButton[][]
): Promise<boolean> {
  const payload: Record<string, unknown> = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
  };
  if (keyboard) {
    payload.reply_markup = { inline_keyboard: keyboard };
  }
  return tgCall(botToken, 'sendMessage', payload);
}

/**
 * Updates an inline wizard card in place so steps stay inside one clean
 * message. Falls back to sendMessage if the original message cannot be edited.
 */
async function editOrSendText(
  botToken: string,
  chatId: number | string,
  messageId: number | undefined,
  text: string,
  keyboard?: InlineButton[][]
): Promise<boolean> {
  if (messageId !== undefined) {
    const payload: Record<string, unknown> = {
      chat_id: chatId,
      message_id: messageId,
      text,
      parse_mode: 'HTML',
    };
    if (keyboard) {
      payload.reply_markup = { inline_keyboard: keyboard };
    }
    const edited = await tgCall(botToken, 'editMessageText', payload);
    if (edited) return true;
  }
  return sendText(botToken, chatId, text, keyboard);
}
// #endregion

// #region Bilingual Menus & Stateless Builder Keyboards
function buildWelcomeView(
  lang: BotLang,
  demoUrl: string
): { text: string; keyboard: InlineButton[][] } {
  const text = pick(
    lang,
    [
      '<b>Welcome to Vowly Digital</b> ✨',
      'Modern &amp; Ethiopian digital invitations for weddings, bridal showers, graduations, birthdays, Kiristina, confessions, proposals &amp; corporate events — bilingual (EN/አማ), Light &amp; Dark mode &amp; smart RSVP.',
      '',
      'Choose an option below to explore or start your booking:',
    ].join('\n'),
    [
      '<b>እንኳን ወደ Vowly Digital (ቫውሊ ዲጂታል) በደህና መጡ</b> ✨',
      'ዘመናዊ እና ባህላዊ የኢትዮጵያ ዲጂታል የሰርግ፣ የብራይዳል ሻወር እና የምረቃ ግብዣዎች — EN/አማ፣ ብርሃን/ጨለማ፣ ድርብ ካሌንደር እና RSVP።',
      '',
      'ለማየት ወይም ጥቅል ለመምረጥ ከታች ይጫኑ፡',
    ].join('\n')
  );

  const keyboard: InlineButton[][] = [];
  if (demoUrl) {
    keyboard.push([
      { text: pick(lang, 'Explore 53 Live Designs', '53 ዲዛይኖችን ይመልከቱ'), url: demoUrl },
    ]);
  }
  keyboard.push(
    [{ text: pick(lang, 'Choose My Package', 'ጥቅል ይምረጡ'), callback_data: `s:${lang}` }],
    [
      { text: pick(lang, 'Packages & Prices', 'ዋጋ እና ጥቅሎች'), callback_data: `p:${lang}` },
      { text: pick(lang, 'How to Book', 'እንዴት ይዘዙ?'), callback_data: `h:${lang}` },
    ],
    [{ text: pick(lang, 'አማርኛ / Amharic', 'English / እንግሊዝኛ'), callback_data: lang === 'en' ? 'm:am' : 'm:en' }]
  );
  return { text, keyboard };
}

function buildPricingView(
  lang: BotLang,
  demoUrl: string
): { text: string; keyboard: InlineButton[][] } {
  const text = pick(
    lang,
    [
      '<b>Vowly Digital Packages</b>',
      '',
      '• <b>Essential (Digital Card):</b> Cover reveal, schedule, map, dress palette &amp; countdown.',
      '• <b>Signature (Most Popular):</b> Adds RSVP, Our Story, gallery, FAQ, calendar sync &amp; Dark/Light mode.',
      '• <b>Premier (Multicultural Suite):</b> Adds EN/አማ, dual Ethiopian/Gregorian calendar, cultural guide, local/diaspora gifts, travel &amp; guestbook.',
      '',
      '<i>Tip: Use our live builder to customize every section &amp; add-on.</i>',
    ].join('\n'),
    [
      '<b>የVowly Digital ጥቅሎች</b>',
      '',
      '• <b>መሠረታዊ (Essential):</b> መክፈቻ ካርድ፣ መርሐ ግብር፣ ካርታ፣ ቀለማት እና ቆጣሪ።',
      '• <b>ሲግኔቸር (Signature):</b> RSVP፣ ታሪካችን፣ ጋለሪ፣ FAQ፣ ካሌንደር እና ብርሃን/ጨለማ።',
      '• <b>ፕሪሚየር (Premier):</b> EN/አማ፣ ድርብ ካሌንደር፣ የባህል መመሪያ፣ የስጦታ አማራጮች እና መዝገብ።',
      '',
      '<i>ምክር፡ የራስዎን ጥቅል ለመምረጥ ከታች ያለውን መምረጫ ይክፈቱ።</i>',
    ].join('\n')
  );

  const keyboard: InlineButton[][] = [
    [{ text: pick(lang, 'Start Package Selection', 'ጥቅል መምረጥ ጀምር'), callback_data: `s:${lang}` }],
  ];
  if (demoUrl) {
    keyboard.push(
      [
        {
          text: pick(lang, 'Wedding Builder', 'የሰርግ መምረጫ'),
          url: `${demoUrl}/?template=jebena&category=wedding`,
        },
        {
          text: pick(lang, 'Bridal Builder', 'ብራይዳል መምረጫ'),
          url: `${demoUrl}/?template=bs-builder&category=bridal-shower`,
        },
      ],
      [
        {
          text: pick(lang, 'Graduation Builder', 'የምረቃ መምረጫ'),
          url: `${demoUrl}/?template=grad-builder&category=graduation`,
        },
      ]
    );
  }
  keyboard.push([{ text: pick(lang, 'Back to Menu', 'ወደ ዋና ማውጫ'), callback_data: `m:${lang}` }]);
  return { text, keyboard };
}

function buildBookingHelpView(lang: BotLang): { text: string; keyboard: InlineButton[][] } {
  const text = pick(
    lang,
    [
      '<b>How to Send Your Booking Request</b>',
      '1. Tap <b>Choose My Package</b> below, OR copy your brief from the live builder.',
      '2. Paste your Package Brief or reply here with your <b>wedding date &amp; contact phone/@username</b>.',
      '3. We forward it directly to our team and reply with your quote &amp; timeline!',
    ].join('\n'),
    [
      '<b>የማስያዣ ጥያቄዎን እንዴት ይላኩ?</b>',
      '1. ከታች <b>ጥቅል ይምረጡ</b> የሚለውን ይጫኑ ወይም ከድረ-ገጹ <b>ምርጫውን ቅዳ</b> ይበሉ።',
      '2. የመረጡትን ዝርዝር ወይም <b>የሰርግ ቀንዎን እና ስልክዎን</b> እዚህ ይላኩ።',
      '3. ወዲያውኑ ዋጋ እና የዝግጅት ጊዜ እንልክልዎታለን!',
    ].join('\n')
  );

  return {
    text,
    keyboard: [
      [{ text: pick(lang, 'Choose My Package', 'ጥቅል ይምረጡ'), callback_data: `s:${lang}` }],
      [{ text: pick(lang, 'Back to Menu', 'ወደ ዋና ማውጫ'), callback_data: `m:${lang}` }],
    ],
  };
}
// #endregion

// #region Stateless Callback Step Handler
function parseSelectionParts(raw: string): string[] {
  return raw.split('|');
}

function buildStepView(
  prefix: string,
  parts: string[],
  lang: BotLang
): { text: string; keyboard: InlineButton[][] } | null {
  if (prefix === 's') {
    return {
      text: pick(lang, '<b>Step 1 of 4:</b> Choose your base tier:', '<b>ደረጃ 1/4:</b> መሠረታዊ ጥቅል ይምረጡ፡'),
      keyboard: [
        [{ text: labelFor(TIER_LABELS, 'ess', lang), callback_data: `b1:${lang}|ess` }],
        [{ text: labelFor(TIER_LABELS, 'sig', lang), callback_data: `b1:${lang}|sig` }],
        [{ text: labelFor(TIER_LABELS, 'pre', lang), callback_data: `b1:${lang}|pre` }],
        [{ text: pick(lang, 'Back', 'ተመለስ'), callback_data: `m:${lang}` }],
      ],
    };
  }

  if (prefix === 'b1') {
    const tier = parts[0] ?? 'sig';
    return {
      text: pick(lang, '<b>Step 2 of 4:</b> Choose invitation language(s):', '<b>ደረጃ 2/4:</b> ቋንቋ ይምረጡ፡'),
      keyboard: [
        [{ text: labelFor(LANG_LABELS, 'en', lang), callback_data: `b2:${lang}|${tier}|en` }],
        [{ text: labelFor(LANG_LABELS, 'am', lang), callback_data: `b2:${lang}|${tier}|am` }],
        [{ text: labelFor(LANG_LABELS, 'bo', lang), callback_data: `b2:${lang}|${tier}|bo` }],
        [{ text: pick(lang, 'Back', 'ተመለስ'), callback_data: `s:${lang}` }],
      ],
    };
  }

  if (prefix === 'b2') {
    const [tier = 'sig', pLang = 'bo'] = parts;
    return {
      text: pick(lang, '<b>Step 3 of 4:</b> Choose calendar format:', '<b>ደረጃ 3/4:</b> ካሌንደር ይምረጡ፡'),
      keyboard: [
        [{ text: labelFor(CAL_LABELS, 'gr', lang), callback_data: `b3:${lang}|${tier}|${pLang}|gr` }],
        [{ text: labelFor(CAL_LABELS, 'et', lang), callback_data: `b3:${lang}|${tier}|${pLang}|et` }],
        [{ text: labelFor(CAL_LABELS, 'du', lang), callback_data: `b3:${lang}|${tier}|${pLang}|du` }],
        [{ text: pick(lang, 'Back', 'ተመለስ'), callback_data: `b1:${lang}|${tier}` }],
      ],
    };
  }

  if (prefix === 'b3') {
    const [tier = 'sig', pLang = 'bo', cal = 'du'] = parts;
    return {
      text: pick(lang, '<b>Step 4 of 4:</b> Choose theme mode:', '<b>ደረጃ 4/4:</b> የገጽታ ምርጫ፡'),
      keyboard: [
        [{ text: labelFor(THEME_LABELS, 'li', lang), callback_data: `b4:${lang}|${tier}|${pLang}|${cal}|li` }],
        [{ text: labelFor(THEME_LABELS, 'da', lang), callback_data: `b4:${lang}|${tier}|${pLang}|${cal}|da` }],
        [{ text: labelFor(THEME_LABELS, 'bo', lang), callback_data: `b4:${lang}|${tier}|${pLang}|${cal}|bo` }],
        [{ text: pick(lang, 'Back', 'ተመለስ'), callback_data: `b2:${lang}|${tier}|${pLang}` }],
      ],
    };
  }

  if (prefix === 'b4') {
    const [tier = 'sig', pLang = 'bo', cal = 'du', th = 'bo'] = parts;
    const summary = [
      pick(lang, '<b>Your Selection Summary</b>', '<b>የመረጡት ጥቅል ማጠቃለያ</b>'),
      `• ${pick(lang, 'Tier', 'ጥቅል')}: ${labelFor(TIER_LABELS, tier, lang)}`,
      `• ${pick(lang, 'Languages', 'ቋንቋ')}: ${labelFor(LANG_LABELS, pLang, lang)}`,
      `• ${pick(lang, 'Calendar', 'ካሌንደር')}: ${labelFor(CAL_LABELS, cal, lang)}`,
      `• ${pick(lang, 'Theme', 'ገጽታ')}: ${labelFor(THEME_LABELS, th, lang)}`,
    ].join('\n');
    return {
      text: summary,
      keyboard: [
        [{ text: pick(lang, 'Send Request to Vowly', 'ጥያቄውን ወደ Vowly ላክ'), callback_data: `go:${lang}|${tier}|${pLang}|${cal}|${th}` }],
        [{ text: pick(lang, 'Restart Selection', 'እንደገና ይምረጡ'), callback_data: `s:${lang}` }],
      ],
    };
  }

  return null;
}

async function handleLeadConfirm(
  env: BotEnv,
  callback: TgCallbackQuery,
  lang: BotLang,
  parts: string[]
): Promise<void> {
  const [tier = 'sig', pLang = 'bo', cal = 'du', th = 'bo'] = parts;
  const chatId = callback.message?.chat.id;

  if (env.adminChatId) {
    const leadCard = [
      '<b>New Vowly Digital Lead</b>',
      `<b>Client:</b> ${formatUserIdentity(callback.from)}`,
      `<b>User ID:</b> <code>${callback.from.id}</code>`,
      `<b>Tier:</b> ${labelFor(TIER_LABELS, tier, 'en')}`,
      `<b>Languages:</b> ${labelFor(LANG_LABELS, pLang, 'en')}`,
      `<b>Calendar:</b> ${labelFor(CAL_LABELS, cal, 'en')}`,
      `<b>Theme:</b> ${labelFor(THEME_LABELS, th, 'en')}`,
    ].join('\n');
    await sendText(env.botToken, env.adminChatId, leadCard);
  }

  if (chatId) {
    const reply = pick(
      lang,
      '<b>Request received!</b> 🎉\nPlease reply with your <b>wedding date</b> and preferred <b>phone number or template name</b> so our team can prepare your quote.',
      '<b>ጥያቄዎ ደርሶናል!</b> 🎉\nእባክዎ <b>የሰርግ ቀንዎን</b> እና <b>ስልክ ቁጥርዎን ወይም የመረጡትን ቴምፕሌት</b> ይላኩልን።'
    );
    await editOrSendText(env.botToken, chatId, callback.message?.message_id, reply, [
      [{ text: pick(lang, 'Back to Menu', 'ወደ ዋና ማውጫ'), callback_data: `m:${lang}` }],
    ]);
  }
}

async function handleCallback(env: BotEnv, callback: TgCallbackQuery): Promise<void> {
  await tgCall(env.botToken, 'answerCallbackQuery', {
    callback_query_id: callback.id,
  });

  const data = callback.data ?? 'm:en';
  const colonIdx = data.indexOf(':');
  const prefix = colonIdx === -1 ? data : data.slice(0, colonIdx);
  const rest = colonIdx === -1 ? '' : data.slice(colonIdx + 1);
  const segments = parseSelectionParts(rest);
  const lang: BotLang = segments[0] === 'am' ? 'am' : 'en';
  const payload = segments.slice(1);
  const chatId = callback.message?.chat.id;
  if (!chatId) return;

  if (prefix === 'go') {
    await handleLeadConfirm(env, callback, lang, payload);
    return;
  }

  const staticViews: Record<string, { text: string; keyboard: InlineButton[][] }> = {
    m: buildWelcomeView(lang, env.demoUrl),
    p: buildPricingView(lang, env.demoUrl),
    h: buildBookingHelpView(lang),
  };

  const view = staticViews[prefix] ?? buildStepView(prefix, payload, lang);
  if (view) {
    await editOrSendText(
      env.botToken,
      chatId,
      callback.message?.message_id,
      view.text,
      view.keyboard
    );
  }
}
// #endregion

// #region Incoming Messages & Admin Channel Posting
async function handleAdminPost(
  env: BotEnv,
  message: TgMessage,
  rawText: string
): Promise<boolean> {
  if (!rawText.startsWith('/post ')) return false;
  if (!env.adminChatId || String(message.chat.id) !== env.adminChatId) {
    return false;
  }
  if (!env.channelId) {
    await sendText(env.botToken, message.chat.id, 'TELEGRAM_CHANNEL_ID is not configured.');
    return true;
  }

  const body = rawText.slice(6).trim();
  if (!body) {
    await sendText(env.botToken, message.chat.id, 'Usage: /post Your announcement text');
    return true;
  }

  const posted = await sendText(env.botToken, env.channelId, body);
  const notice = posted
    ? 'Published to channel successfully.'
    : 'Failed to publish. Confirm the bot is an Admin with Post Messages permission.';
  await sendText(env.botToken, message.chat.id, notice);
  return true;
}

async function handleIncomingBrief(env: BotEnv, message: TgMessage, text: string): Promise<void> {
  if (env.adminChatId) {
    const forward = [
      '<b>New Client Brief / Message</b>',
      `<b>From:</b> ${formatUserIdentity(message.from)}`,
      `<b>User ID:</b> <code>${message.from?.id ?? 'unknown'}</code>`,
      '',
      escapeHtmlSafe(text),
    ].join('\n');
    await sendText(env.botToken, env.adminChatId, forward);
  }

  await sendText(
    env.botToken,
    message.chat.id,
    'Thank you! Your message has been forwarded to the <b>Vowly Digital</b> team. We will reply shortly. / እናመሰግናለን! መልዕክትዎ ደርሶናል።'
  );
}

async function handleMessage(env: BotEnv, message: TgMessage): Promise<void> {
  const text = (message.text ?? '').trim();
  if (!text) return;

  if (await handleAdminPost(env, message, text)) return;
  if (env.adminChatId && String(message.chat.id) === env.adminChatId) return;

  if (text.startsWith('/start') || text.startsWith('/menu')) {
    const view = buildWelcomeView('en', env.demoUrl);
    await sendText(env.botToken, message.chat.id, view.text, view.keyboard);
    return;
  }
  if (text.startsWith('/pricing')) {
    const view = buildPricingView('en', env.demoUrl);
    await sendText(env.botToken, message.chat.id, view.text, view.keyboard);
    return;
  }
  if (text.startsWith('/templates')) {
    const msg = env.demoUrl
      ? `Explore all 53 live designs across 8 categories: ${escapeHtmlSafe(env.demoUrl)}`
      : 'Our live showcase link will be added shortly.';
    await sendText(env.botToken, message.chat.id, msg);
    return;
  }
  if (text.startsWith('/book')) {
    const view = buildStepView('s', [], 'en');
    if (view) await sendText(env.botToken, message.chat.id, view.text, view.keyboard);
    return;
  }

  await handleIncomingBrief(env, message, text);
}
// #endregion

// #region Webhook Entry Point
export async function POST(request: Request): Promise<Response> {
  const env = readBotEnv();
  if (!env.botToken) {
    return jsonResponse({ error: 'TELEGRAM_BOT_TOKEN is not configured.' }, 500);
  }

  if (env.webhookSecret) {
    const incomingSecret = request.headers.get('x-telegram-bot-api-secret-token') ?? '';
    if (incomingSecret !== env.webhookSecret) {
      return jsonResponse({ error: 'Unauthorized webhook request.' }, 401);
    }
  }

  try {
    const update = (await request.json()) as TgUpdate;
    if (update.callback_query) {
      await handleCallback(env, update.callback_query);
    } else if (update.message) {
      await handleMessage(env, update.message);
    }
    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ error: 'Unexpected webhook error.' }, 500);
  }
}
// #endregion
