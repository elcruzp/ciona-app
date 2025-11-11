export type DecodedToken = { sub: string; role: 'admin' | 'client'; iat: number };
export function decodeToken(token: string): DecodedToken | null {
  try {
    const json = Buffer.from(token, 'base64').toString('utf8');
    const obj = JSON.parse(json);
    if (obj?.sub && obj?.role) return obj as DecodedToken;
    return null;
  } catch { return null; }
}
