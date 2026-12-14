// One inquiry, one business. Events for a withdrawn request cannot reopen it.
export function quoteStatus(events) {
  if (!Array.isArray(events)) throw new TypeError('Expected an event list');
  const requested = new Set();
  const withdrawn = new Set();
  for (const { action, channel } of events) {
    if (!['email', 'phone'].includes(channel)) throw new Error('Unknown channel');
    if (action === 'withdraw_request') withdrawn.add(channel);
    else if (action === 'request_quote') requested.add(channel);
    else if (action !== 'import_older_record') throw new Error('Unknown event');
  }
  const replies = [...requested].filter(channel => !withdrawn.has(channel)).sort();
  return { replies, marketing: false, pendingTasks: replies.length };
}

// Demo supports US/Canadian-style 10-digit input. Reject extensions and ambiguous formats.
export function phoneKey(value) {
  if (typeof value !== 'string' || !/^\+?[\d .()-]+$/.test(value.trim())) return null;
  const raw = value.trim();
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+') && !/^1\d{10}$/.test(digits)) return null;
  const local = digits.replace(/^1(?=\d{10}$)/, '');
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(local) ? '+1' + local : null;
}

export function phoneReview(value, blocked) {
  const key = phoneKey(value);
  const keys = blocked.map(phoneKey);
  if (!key || keys.includes(null)) return 'manual review';
  return keys.includes(key) ? 'blocked' : 'check permission';
}
