// The fragment stays in the reader's browser. The file name contains only the random ID.
export function parseLink(fragment) {
  const parts = /^#([a-f0-9]{32})\.([a-f0-9]{64})$/.exec(fragment);
  if (!parts) throw new Error("Invalid unlisted link");
  return {
    id: parts[1],
    key: Uint8Array.from(parts[2].match(/../g), pair => parseInt(pair, 16)),
  };
}

export async function openPost(bytes, key) {
  const secret = await crypto.subtle.importKey("raw", key, "AES-GCM", false, [
    "decrypt",
  ]);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.slice(0, 12) },
    secret,
    bytes.slice(12)
  );
  return JSON.parse(new TextDecoder().decode(plain));
}
