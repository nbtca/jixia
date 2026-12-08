import { env } from "cloudflare:workers";

interface Claims {
  aud?: string | string[];
  iss?: string;
  exp?: number;
  email?: string;
}

interface Jwk extends JsonWebKey {
  kid: string;
}

const KEYS_TTL = 60 * 60 * 1000;
const KEYS_RETRY = 60 * 1000;
const ALGORITHM = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };

let keys: { fetched: number; byId: Map<string, CryptoKey> } | undefined;

const decode = (value: string) => Uint8Array.fromBase64(value, { alphabet: "base64url" });
const parse = <T>(value: string): T => JSON.parse(new TextDecoder().decode(decode(value)));

// Cloudflare Access rotates its signing keys, so an unknown key ID refetches them, at most once a minute.
async function signingKey(kid: string) {
  const age = keys ? Date.now() - keys.fetched : Infinity;
  if (age > KEYS_TTL || (!keys?.byId.has(kid) && age > KEYS_RETRY)) {
    const response = await fetch(`${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`);
    if (!response.ok) throw new Error(`Access certs answered ${response.status}`);
    const { keys: jwks } = await response.json<{ keys: Jwk[] }>();
    keys = {
      fetched: Date.now(),
      byId: new Map(
        await Promise.all(
          jwks.map(async (jwk) => [jwk.kid, await crypto.subtle.importKey("jwk", jwk, ALGORITHM, false, ["verify"])] as const),
        ),
      ),
    };
  }
  return keys?.byId.get(kid);
}

function token(request: Request) {
  const header = request.headers.get("Cf-Access-Jwt-Assertion");
  if (header) return header;
  for (const pair of (request.headers.get("Cookie") ?? "").split("; ")) {
    if (pair.startsWith("CF_Authorization=")) return pair.slice("CF_Authorization=".length);
  }
}

/** Returns the signed-in member's email, or null when the request carries no valid Access token for this app. */
export async function member(request: Request): Promise<string | null> {
  const jwt = token(request);
  const [header, payload, signature] = jwt?.split(".") ?? [];
  if (!header || !payload || !signature) return null;
  let kid: string, alg: string, claims: Claims;
  try {
    ({ kid, alg } = parse<{ kid: string; alg: string }>(header));
    claims = parse<Claims>(payload);
  } catch {
    return null;
  }
  if (alg !== "RS256") return null;
  const key = await signingKey(kid);
  if (!key) return null;
  const valid = await crypto.subtle.verify(ALGORITHM, key, decode(signature), new TextEncoder().encode(`${header}.${payload}`));
  if (!valid) return null;
  const fresh = claims.exp !== undefined && claims.exp > Date.now() / 1000;
  const ours = claims.iss === env.ACCESS_TEAM_DOMAIN && [claims.aud].flat().includes(env.ACCESS_AUD);
  return fresh && ours && claims.email ? claims.email.toLowerCase() : null;
}
