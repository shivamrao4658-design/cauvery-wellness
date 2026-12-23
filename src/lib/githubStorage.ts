const OWNER = 'shivamrao4658-design';
const REPO = 'cauvery-wellness';
const FILE_PATH = 'public/data/storefront.json';
const BRANCH = 'main';

const API_BASE = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`;

export interface StorefrontData {
  updatedAt: string;
  announcement: { enabled: boolean; text: string };
  products: Array<{
    id: string;
    name: string;
    category: string;
    price: number;
    inStock: boolean;
    stockQty: number;
    summary: string;
    imageUrl: string;
  }>;
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const clean = b64.replace(/\s/g, '');
  const binary = atob(clean);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export async function loadStorefrontFromGitHub(
  token: string,
): Promise<{ data: StorefrontData; sha: string }> {
  const res = await fetch(`${API_BASE}?ref=${BRANCH}`, {
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token.trim()}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });

  if (res.status === 401 || res.status === 403) {
    throw new Error('Invalid token or missing Contents write permission on cauvery-wellness.');
  }
  if (!res.ok) {
    throw new Error(`GitHub load failed (${res.status}). Make sure ${FILE_PATH} exists.`);
  }

  const json = (await res.json()) as { content: string; sha: string };
  return {
    data: JSON.parse(base64ToUtf8(json.content)) as StorefrontData,
    sha: json.sha,
  };
}

export async function saveStorefrontToGitHub(
  token: string,
  data: StorefrontData,
  currentSha: string,
  commitMessage = 'Update Cauvery Wellness catalog via Admin',
): Promise<{ newSha: string }> {
  const payload: StorefrontData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  const res = await fetch(API_BASE, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token.trim()}`,
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: JSON.stringify({
      message: commitMessage,
      content: utf8ToBase64(JSON.stringify(payload, null, 2) + '\n'),
      sha: currentSha,
      branch: BRANCH,
    }),
  });

  if (res.status === 409) {
    throw new Error('Someone else updated storefront.json. Refresh and try saving again.');
  }
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub save failed (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { content: { sha: string } };
  return { newSha: json.content.sha };
}
