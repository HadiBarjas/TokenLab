export interface JsonToken {
  text: string;
  className?: string;
}

export interface DecodedJwtResult {
  header: unknown | null;
  payload: unknown | null;
  signature: string;
  isError: boolean;
}

function decodeBase64Url(segment: string): unknown {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(normalized));
}

/** Decodes a JWT string into header, payload, and signature parts. */
export function decodeJwt(rawToken: string): DecodedJwtResult {
  const token = rawToken.trim();
  if (!token) {
    return {
      header: null,
      payload: null,
      signature: 'your-signature-will-appear-here',
      isError: false,
    };
  }

  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT format.');
    }
    return {
      header: decodeBase64Url(parts[0]),
      payload: decodeBase64Url(parts[1]),
      signature: parts[2],
      isError: false,
    };
  } catch {
    return {
      header: null,
      payload: null,
      signature: 'Invalid Signature',
      isError: true,
    };
  }
}

const JSON_TOKEN_REGEX =
  /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

/** Tokenizes formatted JSON into syntax-highlighted spans without innerHTML. */
export function tokenizeJson(value: unknown): JsonToken[] {
  const formatted = JSON.stringify(value, undefined, 2);
  const tokens: JsonToken[] = [];
  let lastIndex = 0;

  for (const match of formatted.matchAll(JSON_TOKEN_REGEX)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      tokens.push({ text: formatted.slice(lastIndex, matchIndex) });
    }

    const tokenText = match[0];
    let className = 'JsonNumber';
    if (tokenText.startsWith('"')) {
      className = tokenText.endsWith(':') ? 'JsonKey' : 'JsonString';
    } else if (tokenText === 'true' || tokenText === 'false') {
      className = 'JsonBoolean';
    } else if (tokenText === 'null') {
      className = 'JsonNull';
    }

    tokens.push({ text: tokenText, className });
    lastIndex = matchIndex + tokenText.length;
  }

  if (lastIndex < formatted.length) {
    tokens.push({ text: formatted.slice(lastIndex) });
  }

  return tokens;
}
