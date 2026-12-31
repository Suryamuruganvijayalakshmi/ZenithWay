/**
 * ZenithWay Technologies — Form Sanitization, Validation & Rate Limiting
 */

export function sanitizeInput(value) {
    if (typeof value !== 'string') return '';
    return value
        .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F]/g, '')
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]+>/g, '')
        .replace(/javascript:/gi, '')
        .trim();
}

const EMAIL_REGEX =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function isValidEmail(email) {
    if (typeof email !== 'string') return false;
    const trimmed = email.trim();
    return trimmed.length >= 5 && trimmed.length <= 120 && EMAIL_REGEX.test(trimmed);
}

export function isValidName(name) {
    if (typeof name !== 'string') return false;
    const trimmed = name.trim();
    return trimmed.length >= 2 && trimmed.length <= 100;
}

export function isValidMessage(msg) {
    if (typeof msg !== 'string') return false;
    const trimmed = msg.trim();
    return trimmed.length >= 10 && trimmed.length <= 3000;
}

export function checkRateLimit(storageKey = 'zenithway_form_cooldown', cooldownSeconds = 15) {
    try {
        const lastTime = sessionStorage.getItem(storageKey);
        if (!lastTime) return { allowed: true, remainingSeconds: 0 };
        const elapsed = (Date.now() - parseInt(lastTime, 10)) / 1000;
        if (elapsed < cooldownSeconds) {
            return {
                allowed: false,
                remainingSeconds: Math.ceil(cooldownSeconds - elapsed),
            };
        }
    } catch {
        // sessionStorage may be unavailable
    }
    return { allowed: true, remainingSeconds: 0 };
}

export function recordSubmission(storageKey = 'zenithway_form_cooldown') {
    try {
        sessionStorage.setItem(storageKey, Date.now().toString());
    } catch {
        // ignore storage errors
    }
}
