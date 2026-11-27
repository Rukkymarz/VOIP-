const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const icons = {
  logo: '<svg viewBox="0 0 24 24"><path d="M6.8 3.7 9 6c.4.4.4 1 .1 1.4L7.8 9.2c-.3.4-.3.9 0 1.3a15 15 0 0 0 5.7 5.7c.4.3.9.3 1.3 0l1.8-1.3c.4-.3 1-.3 1.4.1l2.3 2.2c.4.4.4 1 0 1.4l-1.5 1.5c-.8.8-2 1.2-3.1.8C10.6 18.9 5.1 13.4 3.1 7.3c-.4-1.1 0-2.3.8-3.1l1.5-1.5c.4-.4 1-.4 1.4 0Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5.2 3.5 7.5 5.8c.4.4.4 1 .1 1.4L6.4 8.9c-.3.4-.3.9 0 1.3a14 14 0 0 0 5.4 5.4c.4.3.9.3 1.3 0l1.7-1.2c.4-.3 1-.3 1.4.1l2.3 2.3c.4.4.4 1 0 1.4l-1.4 1.4c-.7.7-1.8 1-2.8.7C9.6 18.3 5.7 14.4 3.7 9.7c-.3-1 0-2.1.7-2.8l1.4-1.4c.4-.4 1-.4 1.4 0Z"/></svg>',
  message: '<svg viewBox="0 0 24 24"><path d="M20 11.5a7.8 7.8 0 0 1-8 7.5 9.2 9.2 0 0 1-2.7-.4L4 20l1.4-4.1A7.3 7.3 0 0 1 4 11.5 7.8 7.8 0 0 1 12 4a7.8 7.8 0 0 1 8 7.5Z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.1"/><path d="M3.5 20c0-3 2.5-5.1 5.5-5.1s5.5 2.1 5.5 5.1"/><path d="M16 5.2a3 3 0 0 1 0 5.7M17.5 14.6c1.9.5 3.2 2 3.2 4.1"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>',
  sim: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6v5H9zM9 17h2M13 17h2"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 19 6v5.5c0 4.2-2.9 7.5-7 9.5-4.1-2-7-5.3-7-9.5V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  backspace: '<svg viewBox="0 0 24 24"><path d="M21 5H8L2 12l6 7h13V5Z"/><path d="m12 9-5 6M7 9l5 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  arrowLeft: '<svg viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></svg>',
  phoneSmall: '<svg viewBox="0 0 24 24"><path d="M5.2 3.5 7.5 5.8c.4.4.4 1 .1 1.4L6.4 8.9c-.3.4-.3.9 0 1.3a14 14 0 0 0 5.4 5.4c.4.3.9.3 1.3 0l1.7-1.2c.4-.3 1-.3 1.4.1l2.3 2.3c.4.4.4 1 0 1.4l-1.4 1.4c-.7.7-1.8 1-2.8.7C9.6 18.3 5.7 14.4 3.7 9.7c-.3-1 0-2.1.7-2.8l1.4-1.4c.4-.4 1-.4 1.4 0Z"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M11 5 6.5 9H3v6h3.5L11 19V5Z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  keypad: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1"/><circle cx="12" cy="6" r="1"/><circle cx="18" cy="6" r="1"/><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/><circle cx="6" cy="18" r="1"/><circle cx="12" cy="18" r="1"/><circle cx="18" cy="18" r="1"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 21c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M3 11.5 21 3l-8.5 18-2.2-7.3L3 11.5Z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>',
  help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 3.4 2.2c-.7.3-1.1 1-1.1 1.8v.4M12 17h.01"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7"/></svg>',
  capture: '<svg viewBox="0 0 24 24"><path d="M12 3v12M8 11l4 4 4-4M5 17v3h14v-3"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z"/></svg>',
  window: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9h16"/></svg>'
};

const regions = [
  { code: 'US', name: 'United States', dial: '+1', digits: 10, flag: '🇺🇸', status: 'Demo line', region: 'North America' },
  { code: 'CA', name: 'Canada', dial: '+1', digits: 10, flag: '🇨🇦', status: 'Carrier setup', region: 'North America' },
  { code: 'PH', name: 'Philippines', dial: '+63', digits: 10, flag: '🇵🇭', status: 'Carrier setup', region: 'Asia Pacific' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', digits: 10, flag: '🇬🇧', status: 'Carrier setup', region: 'Europe' },
  { code: 'AU', name: 'Australia', dial: '+61', digits: 9, flag: '🇦🇺', status: 'Carrier setup', region: 'Asia Pacific' },
  { code: 'IN', name: 'India', dial: '+91', digits: 10, flag: '🇮🇳', status: 'Carrier setup', region: 'Asia Pacific' },
  { code: 'SG', name: 'Singapore', dial: '+65', digits: 8, flag: '🇸🇬', status: 'Carrier setup', region: 'Asia Pacific' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', digits: 9, flag: '🇦🇪', status: 'Carrier setup', region: 'Middle East' }
];

const state = {
  view: 'calls',
  number: '',
  region: 'US',
  selectedChat: 0,
  messagesOpen: false,
  messages: [
    {
      id: 0, name: 'Maya Chen', initials: 'MC', av: 'a1', time: '9:42', number: '(415) 555-0182',
      thread: [
        { from: 'in', text: 'Are we still on for the market at ten?', time: '9:18' },
        { from: 'out', text: 'Yes. I’ll bring the tote and the good coffee.', time: '9:20' },
        { from: 'in', text: 'Perfect. Meet by the flower stand?', time: '9:41' },
        { from: 'out', text: 'See you there.', time: '9:42' }
      ]
    },
    {
      id: 1, name: 'Devon Brooks', initials: 'DB', av: 'a2', time: '8:05', number: '(415) 555-0119',
      thread: [
        { from: 'in', text: 'The lease is signed. We got the studio!', time: '8:02' },
        { from: 'out', text: 'That’s huge. Congratulations.', time: '8:03' },
        { from: 'in', text: 'Keys Friday. Bring a plant.', time: '8:05' }
      ]
    },
    {
      id: 2, name: 'Priya Raman', initials: 'PR', av: 'a3', time: 'Yesterday', number: '(415) 555-0143',
      thread: [
        { from: 'in', text: 'Sent you the photos from the coast.', time: '17:21' },
        { from: 'out', text: 'The light in the third one is unreal.', time: '17:40' },
        { from: 'in', text: 'Right? I’m printing it for the hall.', time: '17:42' }
      ]
    },
    {
      id: 3, name: 'Noah Williams', initials: 'NW', av: 'a4', time: 'Mon', number: '(415) 555-0170',
      thread: [
        { from: 'in', text: 'Dinner at ours on Sunday? 6-ish.', time: '12:14' },
        { from: 'out', text: 'I’ll bring something for the table.', time: '12:16' }
      ]
    }
  ],
  contacts: [
    { name: 'Maya Chen', number: '(415) 555-0182', initials: 'MC', av: 'a1', tag: 'Friend' },
    { name: 'Devon Brooks', number: '(415) 555-0119', initials: 'DB', av: 'a2', tag: 'Studio' },
    { name: 'Priya Raman', number: '(415) 555-0143', initials: 'PR', av: 'a3', tag: 'Friend' },
    { name: 'Noah Williams', number: '(415) 555-0170', initials: 'NW', av: 'a4', tag: 'Family' },
    { name: 'Lena Ortiz', number: '(415) 555-0126', initials: 'LO', av: 'a5', tag: 'Work' },
    { name: 'Sam Okafor', number: '(415) 555-0194', initials: 'SO', av: '', tag: 'Work' }
  ]
};

try {
  const savedRegion = localStorage.getItem('ringline-region');
  if (savedRegion && regions.some((r) => r.code === savedRegion)) state.region = savedRegion;
} catch {}

const recents = [
  { name: 'Maya Chen', initials: 'MC', av: 'a1', meta: 'Outgoing · 4m 12s', time: '9:42', number: '(415) 555-0182' },
  { name: 'Unknown', initials: '?', av: '', meta: 'Missed · 2 rings', time: '8:57', number: '(415) 555-0108', missed: true },
  { name: 'Devon Brooks', initials: 'DB', av: 'a2', meta: 'Incoming · 12m 08s', time: '8:05', number: '(415) 555-0119' },
  { name: 'Priya Raman', initials: 'PR', av: 'a3', meta: 'Outgoing · 1m 46s', time: 'Yesterday', number: '(415) 555-0143' },
  { name: 'Noah Williams', initials: 'NW', av: 'a4', meta: 'Incoming · 3m 31s', time: 'Mon', number: '(415) 555-0170' }
];

const keypad = [
  ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
  ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
  ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
  ['*', ''], ['0', '+'], ['#', '']
];

const icon = (name) => `<span data-i="${name}">${icons[name] || ''}</span>`;

function hydrateIcons(root = document) {
  $$('[data-i]', root).forEach((el) => {
    const name = el.dataset.i;
    if (icons[name]) el.innerHTML = icons[name];
  });
}

function currentRegion() {
  return regions.find((r) => r.code === state.region) || regions[0];
}

function formatNumber(raw) {
  const region = currentRegion();
  const digits = raw.replace(/\D/g, '').slice(0, region.digits);
  if (!digits) return { text: '', cls: 'placeholder' };
  let text = digits;
  if ((region.code === 'US' || region.code === 'CA') && digits.length >= 10) {
    text = `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  } else if ((region.code === 'US' || region.code === 'CA') && digits.length > 6) {
    text = `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  } else if ((region.code === 'US' || region.code === 'CA') && digits.length > 3) {
    text = `(${digits.slice(0,3)}) ${digits.slice(3)}`;
  } else if (digits.length > 6) {
    text = `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  } else if (digits.length > 3) {
    text = `${digits.slice(0, 3)} ${digits.slice(3)}`;
  }
  return { text, cls: '' };
}

function lineNumber() {
  const region = currentRegion();
  return region.code === 'US' ? '(415) 555-0136' : `${region.dial} 555 0100`;
}

function syncLineNumber() {
  $$('[data-line-number]').forEach((el) => { el.textContent = lineNumber(); });
  $$('[data-line-code]').forEach((el) => { el.textContent = currentRegion().flag + ' ' + currentRegion().dial; });
  $$('[data-line-region]').forEach((el) => { el.textContent = currentRegion().name; });
}

function avatar(c) {
  return `<span class="avatar ${c.av}">${c.initials}</span>`;
}

function renderCalls() {
  return `
    <div class="view-head">
      <div><h1>Calls</h1><p>A quiet place to reach the people who matter.</p></div>
      <button class="primary" data-action="start-call">${icon('plus')}<span class="btn-label">New call</span></button>
    </div>
    <div class="content-grid">
      <section class="dial" aria-label="Dial pad">
        <div class="dial-top">
          <button class="region-trigger" data-action="choose-region" aria-label="Calling region">
            <span class="region-flag">${currentRegion().flag}</span>
            <span class="region-copy"><b>${currentRegion().name}</b><small>${currentRegion().dial}</small></span>
            ${icon('chevron')}
          </button>
          <span class="dial-kicker"><i></i> Ready to call</span>
        </div>
        <div class="dial-number ${formatNumber(state.number).cls}" id="dialNumber">${formatNumber(state.number).text || 'Enter a number'}</div>
        <div class="dial-actions">
          <button data-action="paste" aria-label="Paste number" title="Paste number">${icon('copy')}</button>
          <button data-action="backspace" aria-label="Delete last digit">${icon('backspace')}</button>
        </div>
        <div class="keypad">
          ${keypad.map(([k, letters]) => `<button class="key" data-key="${k}" aria-label="Key ${k}"><b>${k}</b><small>${letters}</small></button>`).join('')}
        </div>
        <div class="dial-bottom">
          <button data-action="new-message" aria-label="Send a message">${icon('message')}</button>
          <button class="call-button" data-action="start-call" aria-label="Start call">${icon('phoneSmall')}</button>
          <button data-action="call-settings" aria-label="Call options">${icon('settings')}</button>
        </div>
        <p class="dial-note">${currentRegion().code === 'US' ? 'US demo number · calls are simulated' : `${currentRegion().name} calling · carrier not connected`}</p>
      </section>
      <div>
        <section class="panel" aria-label="Recent calls">
          <div class="panel-head"><h2>Recent</h2><button class="quiet-button" data-action="clear-recents">Clear</button></div>
          <div class="recent-list" id="recentList"></div>
        </section>
        <div class="insight">
          <div><strong>18m</strong><span>Talk time today</span></div>
          <div><strong>4</strong><span>Conversations</span></div>
          <div><strong>0</strong><span>Missed messages</span></div>
        </div>
      </div>
    </div>`;
}

function renderRecents() {
  const list = $('#recentList');
  if (!list) return;
  list.innerHTML = recents.map((r, i) => `
    <div class="recent">
      ${avatar(r)}
      <div class="recent-main">
        <div class="recent-name">${r.name}${r.missed ? '<em>Missed</em>' : ''}</div>
        <div class="recent-meta">${r.meta}</div>
      </div>
      <div class="recent-side">
        <span class="recent-time">${r.time}</span>
        <button class="call-again" data-call="${i}" aria-label="Call ${r.name}">${icon('phoneSmall')}</button>
      </div>
    </div>`).join('');
}

function renderMessages() {
  const m = state.messages[state.selectedChat];
  return `
    <div class="view-head">
      <div><h1>Messages</h1><p>Small notes, sent over your demo line.</p></div>
      <button class="primary" data-action="new-message">${icon('plus')}<span class="btn-label">New message</span></button>
    </div>
    <div class="messages-layout ${state.messagesOpen ? 'has-chat' : ''}">
      <section class="convo-list" aria-label="Conversations">
        <div class="search-box">${icon('search')}<input id="convoSearch" type="search" placeholder="Search conversations" autocomplete="off"></div>
        <div id="convoItems">
          ${state.messages.map((c) => `
            <button class="convo ${c.id === state.selectedChat ? 'active' : ''}" data-convo="${c.id}">
              ${avatar(c)}
              <div class="convo-body">
                <div class="convo-top"><span class="convo-name">${c.name}</span><span class="convo-time">${c.time}</span></div>
                <div class="convo-preview">${c.thread[c.thread.length - 1].text}</div>
              </div>
              ${c.unread ? '<span class="unread">1</span>' : ''}
            </button>`).join('')}
        </div>
      </section>
      <section class="chat" aria-label="Conversation with ${m.name}">
        <div class="chat-head">
          <button class="icon-buttons back-btn" data-action="close-chat" aria-label="Back to conversations" style="display:${state.messagesOpen ? 'grid' : 'none'}">${icon('arrowLeft')}</button>
          ${avatar(m)}
          <div class="recent-main">
            <div class="recent-name">${m.name}</div>
            <div class="chat-status"><i></i>${m.number}</div>
          </div>
          <div class="icon-buttons">
            <button data-action="call-contact" data-number="${m.number}" data-name="${m.name}" aria-label="Call ${m.name}">${icon('phoneSmall')}</button>
          </div>
        </div>
        <div class="chat-log" id="chatLog">
          <div class="day-rule">Today</div>
          ${m.thread.map((t) => `<div class="bubble ${t.from}">${t.text}<time>${t.time}</time></div>`).join('')}
        </div>
        <form class="chat-compose" id="compose">
          <textarea id="messageInput" rows="1" aria-label="Message" placeholder="Write a message"></textarea>
          <button class="send" type="submit" aria-label="Send message">${icon('send')}</button>
        </form>
      </section>
    </div>`;
}

function renderContacts() {
  return `
    <div class="view-head">
      <div><h1>Contacts</h1><p>${state.contacts.length} people on your line.</p></div>
      <button class="primary" data-action="add-contact">${icon('plus')}<span class="btn-label">Add contact</span></button>
    </div>
    <div class="contacts-grid">
      ${state.contacts.map((c) => `
        <article class="contact-card">
          ${avatar(c)}
          <div><h3>${c.name}</h3><p>${c.tag}</p></div>
          <div class="actions">
            <button data-action="message-contact" data-name="${c.name}" aria-label="Message ${c.name}">${icon('message')}</button>
            <button data-action="call-contact" data-number="${c.number}" data-name="${c.name}" aria-label="Call ${c.name}">${icon('phoneSmall')}</button>
          </div>
        </article>`).join('')}
    </div>`;
}

function renderSettings() {
  const toggle = (label, detail, on) => `
    <div class="setting"><div><label>${label}</label><small>${detail}</small></div><button class="switch" role="switch" aria-checked="${on}" aria-label="${label}"></button></div>`;
  return `
    <div class="view-head"><div><h1>Settings</h1><p>Make the line sound and feel like yours.</p></div></div>
    <div class="settings-grid">
      <section class="panel">
        <div class="set-block">
          <h2>Line connection</h2><p>Live calls and texts need a real carrier behind them.</p>
          <div class="setting"><div><label>Asterisk / SIP</label><small>No server connected in this preview</small></div><span class="pill">Not connected</span></div>
          <div class="setting"><div><label data-line-number>(415) 555-0136</label><small><span data-line-region>United States</span> · reserved sample</small></div><button class="quiet-button" data-action="setup-line">View setup</button></div>
        </div>
        <div class="set-block">
          <h2>Calling region</h2><p>Dial local formats for the country you’re in or calling.</p>
          <button class="region-setting" data-action="choose-region">
            <span class="region-flag">${currentRegion().flag}</span>
            <span class="region-name"><b>${currentRegion().name}</b><small>${currentRegion().dial} · ${currentRegion().status}</small></span>
            ${icon('chevron')}
          </button>
        </div>
        <div class="set-block">
          <h2>Calling</h2><p>Choose how calls arrive and sound.</p>
          ${toggle('Call waiting', 'Hear a soft tone when another call comes in', true)}
          ${toggle('Noise suppression', 'Reduce background sound on calls', true)}
          ${toggle('Show unknown callers', 'Numbers outside your contacts can reach you', false)}
        </div>
        <div class="set-block">
          <h2>Notifications</h2><p>Keep messages and missed calls close.</p>
          ${toggle('Message alerts', 'A quiet chime for new messages', true)}
          ${toggle('Missed call badges', 'Show a count on the Calls tab', true)}
        </div>
      </section>
      <aside>
        <div class="help-card">
          <div class="line-icon">${icon('help')}</div>
          <h3>Connecting a real line</h3>
          <p>This is a local interface preview. Asterisk, a SIP provider and a verified number still need to be connected before live calls or texts work.</p>
          <a href="#calls" data-action="preview-note">What works in this preview</a>
        </div>
      </aside>
    </div>`;
}

function render() {
  const main = $('#main');
  const views = { calls: renderCalls, messages: renderMessages, contacts: renderContacts, settings: renderSettings };
  main.innerHTML = views[state.view]();
  $$('.nav button').forEach((b) => b.classList.toggle('active', b.dataset.view === state.view));
  $$('.mobile-nav button').forEach((b) => b.classList.toggle('active', b.dataset.view === state.view));
  hydrateIcons(main);
  if (state.view === 'calls') renderRecents();
  if (state.view === 'messages') {
    const log = $('#chatLog');
    if (log) log.scrollTop = log.scrollHeight;
  }
  syncLineNumber();
}

function go(view) {
  state.view = view;
  if (view !== 'messages') state.messagesOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function startCall(name = 'Unknown number', number = '') {
  const dialog = $('#dialog');
  dialog.innerHTML = `
    <div class="calling">
      <div class="call-avatar">${(name === 'Unknown number' ? '?' : name.split(' ').map(p => p[0]).slice(0,2).join('')).toUpperCase()}</div>
      <h2>${name}</h2>
      <div class="number">${number || (state.number ? formatNumber(state.number).text : '(415) 555-0136')}</div>
      <div class="call-timer ringing" id="callTimer">Ringing…</div>
      <div class="call-tools">
        <button data-tool="mute" aria-label="Mute">${icon('mic')}Mute</button>
        <button data-tool="speaker" aria-label="Speaker">${icon('speaker')}Speaker</button>
        <button data-tool="keypad" aria-label="Keypad">${icon('keypad')}Keypad</button>
      </div>
      <button class="hangup" data-action="hangup" aria-label="End call">${icon('phoneSmall')}</button>
      <p class="call-caption">Simulated call · no audio is sent</p>
    </div>`;
  hydrateIcons(dialog);
  dialog.showModal();

  let seconds = 0;
  let connected = false;
  const timer = setInterval(() => {
    const el = $('#callTimer');
    if (!el) return clearInterval(timer);
    if (!connected) {
      connected = true;
      el.classList.remove('ringing');
    }
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    el.textContent = `${mins}:${secs}`;
  }, 1000);
  dialog.dataset.timer = timer;

  dialog.addEventListener('close', () => clearInterval(timer), { once: true });
}

function openChatByName(name) {
  let index = state.messages.findIndex((c) => c.name === name);
  if (index === -1) {
    state.messages.unshift({ id: Date.now(), name, initials: name.split(' ').map(p => p[0]).slice(0,2).join(''), av: 'a3', time: 'Now', number: '', thread: [] });
    index = 0;
  }
  state.selectedChat = index;
  state.messagesOpen = true;
  go('messages');
}

function newMessageDialog() {
  const dialog = $('#dialog');
  dialog.innerHTML = `
    <div class="calling" style="text-align:left;padding:26px">
      <h2 style="text-align:center">New message</h2>
      <p class="number" style="text-align:center;margin-bottom:20px">Choose a contact to start a thread.</p>
      <div style="display:grid;gap:7px;position:relative;z-index:1">
        ${state.contacts.map((c) => `<button class="recent" style="border-radius:11px;border:0;background:rgba(255,255,255,.06);color:#fff" data-new-to="${c.name}">${avatar(c)}<div class="recent-main"><div class="recent-name" style="color:#fff">${c.name}</div><div class="recent-meta" style="color:#a9bcaf">${c.number}</div></div></button>`).join('')}
      </div>
      <button class="quiet-button" style="color:#c3d1c6;margin:16px auto 0;display:block" data-action="close-dialog">Cancel</button>
    </div>`;
  hydrateIcons(dialog);
  dialog.showModal();
}

function setupDialog() {
  const dialog = $('#dialog');
  dialog.innerHTML = `
    <div class="setup-sheet">
      <div class="setup-badge">${icon('sim')}</div>
      <h2>Connect a real line</h2>
      <p class="setup-lead">Placeholder calls and texts work now. These three pieces make them real.</p>
      <ol class="setup-steps">
        <li><span>1</span><div><b>Asterisk server</b><small>Run PBX software on a VPS and expose a secure SIP endpoint.</small></div></li>
        <li><span>2</span><div><b>SIP trunk and number</b><small>Use a carrier that supports the calls and messaging you need, and verify the number.</small></div></li>
        <li><span>3</span><div><b>WebRTC and backend</b><small>Add authenticated call signalling. Free numbers and ad-supported calling are not guaranteed.</small></div></li>
      </ol>
      <button class="primary setup-close" data-action="close-dialog">Back to settings</button>
    </div>`;
  hydrateIcons(dialog);
  dialog.showModal();
}

function regionDialog() {
  const dialog = $('#dialog');
  const groups = [...new Set(regions.map((r) => r.region))];
  dialog.innerHTML = `
    <div class="region-sheet">
      <div class="sheet-head">
        <div>
          <h2>Calling region</h2>
          <p>Choose the country you’re calling from or to.</p>
        </div>
        <button class="sheet-close" data-action="close-dialog" aria-label="Close">${icon('x')}</button>
      </div>
      <div class="region-list">
        ${groups.map((group) => `
          <p class="region-group">${group}</p>
          ${regions.filter((r) => r.region === group).map((r) => `
            <button class="region-row ${r.code === state.region ? 'selected' : ''}" data-action="select-region" data-region="${r.code}">
              <span class="region-flag">${r.flag}</span>
              <span class="region-name"><b>${r.name}</b><small>${r.dial} · ${r.status}</small></span>
              ${r.code === state.region ? `<span class="region-check">${icon('check')}</span>` : ''}
            </button>`).join('')}
        `).join('')}
      </div>
      <div class="region-note">
        ${icon('globe')}
        <p>Numbers and calls depend on your carrier and local rules. A VPN changes your IP address, not your carrier’s coverage or terms.</p>
      </div>
    </div>`;
  hydrateIcons(dialog);
  dialog.showModal();
}

function pickCallDialog() {
  const dialog = $('#dialog');
  dialog.innerHTML = `
    <div class="region-sheet">
      <div class="sheet-head">
        <div><h2>New call</h2><p>Pick a contact or dial a number.</p></div>
        <button class="sheet-close" data-action="close-dialog" aria-label="Close">${icon('x')}</button>
      </div>
      <button class="dial-shortcut" data-action="close-and-dial">
        <span class="shortcut-icon">${icon('keypad')}</span>
        <span><b>Dial a number</b><small>${currentRegion().flag} ${currentRegion().name} · ${currentRegion().dial}</small></span>
        ${icon('chevron')}
      </button>
      <p class="region-group">Contacts</p>
      <div class="region-list picker-list">
        ${state.contacts.map((c) => `
          <button class="region-row" data-action="call-contact" data-number="${c.number}" data-name="${c.name}">
            ${avatar(c)}
            <span class="region-name"><b>${c.name}</b><small>${c.number}</small></span>
            <span class="row-call">${icon('phoneSmall')}</span>
          </button>`).join('')}
      </div>
    </div>`;
  hydrateIcons(dialog);
  dialog.showModal();
}

function addContactDialog() {
  const dialog = $('#dialog');
  dialog.innerHTML = `
    <div class="calling" style="text-align:left;padding:26px">
      <h2 style="text-align:center;margin-bottom:18px">Add contact</h2>
      <form id="contactForm" style="display:grid;gap:10px;position:relative;z-index:1">
        <input required name="name" placeholder="Full name" aria-label="Full name" style="border:1px solid #40584b;background:#203a2e;border-radius:9px;padding:11px 12px;color:#fff;outline:0">
        <input required name="number" placeholder="Phone number" aria-label="Phone number" style="border:1px solid #40584b;background:#203a2e;border-radius:9px;padding:11px 12px;color:#fff;outline:0">
        <button class="primary" style="margin-top:5px" type="submit">Save contact</button>
        <button type="button" class="quiet-button" style="color:#c3d1c6;margin-top:3px" data-action="close-dialog">Cancel</button>
      </form>
    </div>`;
  dialog.showModal();
}

document.addEventListener('click', (e) => {
  const viewBtn = e.target.closest('[data-view]');
  if (viewBtn) { go(viewBtn.dataset.view); return; }

  const key = e.target.closest('[data-key]');
  if (key) {
    const raw = state.number.replace(/\D/g, '');
    if (raw.length < currentRegion().digits) {
      state.number += key.dataset.key;
      const d = $('#dialNumber');
      const f = formatNumber(state.number);
      d.textContent = f.text || 'Enter a number';
      d.className = `dial-number ${f.cls}`;
    }
    return;
  }

  const call = e.target.closest('[data-call]');
  if (call) {
    const r = recents[+call.dataset.call];
    startCall(r.name, r.number);
    return;
  }

  const convo = e.target.closest('[data-convo]');
  if (convo) {
    state.selectedChat = +convo.dataset.convo;
    state.messagesOpen = true;
    render();
    return;
  }

  const newTo = e.target.closest('[data-new-to]');
  if (newTo) {
    $('#dialog').close();
    openChatByName(newTo.dataset.newTo);
    return;
  }

  const tool = e.target.closest('[data-tool]');
  if (tool) {
    tool.classList.toggle('on');
    toast(`${tool.dataset.tool === 'mute' ? 'Microphone muted' : tool.dataset.tool === 'speaker' ? 'Speaker on' : 'Keypad opened'} (simulated)`);
    return;
  }

  const action = e.target.closest('[data-action]')?.dataset.action;
  if (!action) return;

  if (action === 'backspace') {
    state.number = state.number.slice(0, -1);
    const f = formatNumber(state.number);
    $('#dialNumber').textContent = f.text || 'Enter a number';
    $('#dialNumber').className = `dial-number ${f.cls}`;
  } else if (action === 'paste') {
    if (!navigator.clipboard?.readText) return toast('Clipboard access is unavailable here.');
    navigator.clipboard.readText().then((text) => {
      state.number = text.replace(/\D/g, '').slice(0, currentRegion().digits);
      const f = formatNumber(state.number);
      $('#dialNumber').textContent = f.text || 'Enter a number';
      $('#dialNumber').className = `dial-number ${f.cls}`;
      toast(f.text ? 'Number pasted' : 'No number found');
    }).catch(() => toast('Clipboard access was blocked.'));
  } else if (action === 'copy') {
    const text = lineNumber();
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
    toast(`${currentRegion().name} demo number copied`);
  } else if (action === 'choose-region') {
    regionDialog();
  } else if (action === 'select-region') {
    const code = e.target.closest('[data-region]').dataset.region;
    state.region = code;
    state.number = '';
    try { localStorage.setItem('ringline-region', code); } catch {}
    $('#dialog').close();
    render();
    syncLineNumber();
    toast(`${currentRegion().name} selected · ${currentRegion().dial}`);
  } else if (action === 'close-and-dial') {
    $('#dialog').close();
    $('#dialNumber')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else if (action === 'start-call') {
    if (state.number.replace(/\D/g, '').length < 7) return pickCallDialog();
    startCall('New call', `${currentRegion().dial} ${formatNumber(state.number).text}`);
  } else if (action === 'new-message') {
    newMessageDialog();
  } else if (action === 'add-contact') {
    addContactDialog();
  } else if (action === 'message-contact') {
    openChatByName(e.target.closest('[data-name]').dataset.name);
  } else if (action === 'call-contact') {
    startCall(e.target.closest('[data-name]').dataset.name, e.target.closest('[data-number]')?.dataset.number);
  } else if (action === 'hangup') {
    $('#dialog').close();
    toast('Call ended');
  } else if (action === 'close-dialog') {
    $('#dialog').close();
  } else if (action === 'close-chat') {
    state.messagesOpen = false;
    render();
  } else if (action === 'clear-recents') {
    $$('.recent', $('#recentList')).forEach((r) => r.remove());
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'No recent calls. Make your first one.';
    $('#recentList').append(p);
    toast('Recent calls cleared');
  } else if (action === 'call-settings') {
    toast('Calling options are in Settings.');
    go('settings');
  } else if (action === 'preview-note') {
    toast('The interface works locally. Live calling needs a connected Asterisk server.');
  } else if (action === 'setup-line') {
    setupDialog();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'compose') {
    e.preventDefault();
    const input = $('#messageInput');
    const text = input.value.trim();
    if (!text) return;
    const m = state.messages[state.selectedChat];
    m.thread.push({ from: 'out', text, time: 'Now' });
    m.time = 'Now';
    render();
    setTimeout(() => {
      const log = $('#chatLog');
      if (log) log.scrollTop = log.scrollHeight;
    });
  }
  if (e.target.id === 'contactForm') {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = data.get('name').trim();
    const number = data.get('number').trim();
    const initials = name.split(' ').map(p => p[0]).slice(0,2).join('').toUpperCase();
    state.contacts.push({ name, number, initials, av: 'a5', tag: 'New' });
    $('#dialog').close();
    render();
    toast(`${name} added`);
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'convoSearch') {
    const q = e.target.value.toLowerCase();
    $$('.convo').forEach((el) => {
      el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  }
  if (e.target.id === 'messageInput') {
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 90)}px`;
  }
});

$('#dialog').addEventListener('click', (e) => {
  if (e.target.id === 'dialog') $('#dialog').close();
});

function injectMobileNav() {
  const nav = document.createElement('nav');
  nav.className = 'mobile-nav';
  nav.setAttribute('aria-label', 'Mobile navigation');
  nav.innerHTML = `
    <button data-view="calls">${icon('phone')}Calls</button>
    <button data-view="messages">${icon('message')}Messages</button>
    <button data-view="contacts">${icon('users')}Contacts</button>
    <button data-view="settings">${icon('settings')}Settings</button>`;
  document.body.append(nav);
  hydrateIcons(nav);
}

localStorage.removeItem('ringline-state');
window.addEventListener('keydown', (e) => {
  if (state.view !== 'calls' || $('#dialog').open || e.target.matches('input, textarea')) return;
  if (/^[0-9*#]$/.test(e.key)) {
    const next = state.number + e.key;
    if (next.replace(/\D/g, '').length <= currentRegion().digits) state.number = next;
    const f = formatNumber(state.number);
    const d = $('#dialNumber');
    d.textContent = f.text || 'Enter a number';
    d.className = `dial-number ${f.cls}`;
  }
  if (e.key === 'Backspace') {
    e.preventDefault();
    state.number = state.number.slice(0, -1);
    const f = formatNumber(state.number);
    const d = $('#dialNumber');
    d.textContent = f.text || 'Enter a number';
    d.className = `dial-number ${f.cls}`;
  }
});

injectMobileNav();
hydrateIcons();
render();
