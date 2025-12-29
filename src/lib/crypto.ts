/**
 * Web Crypto API utilities for secure token storage
 */

const ALGORITHM = 'AES-GCM'
const KEY_LENGTH = 256
const IV_LENGTH = 12

/**
 * Generate a random encryption key
 */
async function generateKey(): Promise<CryptoKey> {
  return crypto.subtle.generateKey(
    { name: ALGORITHM, length: KEY_LENGTH },
    true,
    ['encrypt', 'decrypt'],
  )
}

/**
 * Get or create the encryption key
 * Stores in sessionStorage for persistence within session
 */
async function getOrCreateKey(): Promise<CryptoKey> {
  const storedKey = sessionStorage.getItem('_ek')

  if (storedKey) {
    const keyData = JSON.parse(storedKey)
    return crypto.subtle.importKey(
      'jwk',
      keyData,
      { name: ALGORITHM },
      true,
      ['encrypt', 'decrypt'],
    )
  }

  const key = await generateKey()
  const exportedKey = await crypto.subtle.exportKey('jwk', key)
  sessionStorage.setItem('_ek', JSON.stringify(exportedKey))

  return key
}

/**
 * Encrypt a string value
 */
export async function encrypt(value: string): Promise<string> {
  try {
    const key = await getOrCreateKey()
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH))
    const encoder = new TextEncoder()

    const encrypted = await crypto.subtle.encrypt(
      { name: ALGORITHM, iv },
      key,
      encoder.encode(value),
    )

    // Combine IV and encrypted data
    const combined = new Uint8Array(iv.length + encrypted.byteLength)
    combined.set(iv)
    combined.set(new Uint8Array(encrypted), iv.length)

    return btoa(String.fromCharCode(...combined))
  } catch {
    // Fallback to base64 encoding if Web Crypto is unavailable
    return btoa(value)
  }
}

/**
 * Decrypt an encrypted string
 */
export async function decrypt(encryptedValue: string): Promise<string> {
  try {
    const key = await getOrCreateKey()
    const combined = Uint8Array.from(atob(encryptedValue), c => c.charCodeAt(0))

    const iv = combined.slice(0, IV_LENGTH)
    const data = combined.slice(IV_LENGTH)

    const decrypted = await crypto.subtle.decrypt(
      { name: ALGORITHM, iv },
      key,
      data,
    )

    return new TextDecoder().decode(decrypted)
  } catch {
    // Fallback to base64 decoding
    return atob(encryptedValue)
  }
}

/**
 * Generate a secure random string
 */
export function generateRandomString(length: number = 32): string {
  const array = new Uint8Array(length)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

/**
 * Hash a value using SHA-256
 */
export async function hash(value: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(value)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('')
}
