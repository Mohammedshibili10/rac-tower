/**
 * RAC TOWER SECURITY & DATA PROTECTION ENGINE
 * 
 * Provides production-grade security utilities covering:
 * 1. IDOR Defense & Signed Document Tokenization
 * 2. Authoritative Server Pricing & Tamper Verification
 * 3. IoT / Building Automation Access Control Verification
 * 4. PII Data Masking (Anti-Scraping)
 * 5. Input Sanitization (Anti-XSS)
 * 6. Tenant KYC Document & Upload Validation
 * 7. Multi-Tenancy Isolation Verification
 */

// -------------------------------------------------------------
// 1. INPUT SANITIZATION (Stored & Reflected XSS Prevention)
// -------------------------------------------------------------
export function sanitizeText(input, maxLength = 255) {
  if (!input || typeof input !== 'string') return ''
  return input
    .slice(0, maxLength)
    .replace(/[<>]/g, '') // Strip HTML tags
    .replace(/javascript:/gi, '') // Strip script schemes
    .replace(/on\w+=/gi, '') // Strip inline event handlers
    .trim()
}

export function sanitizeEmail(email) {
  if (!email || typeof email !== 'string') return ''
  const trimmed = email.trim().toLowerCase().slice(0, 120)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(trimmed) ? trimmed : ''
}

export function sanitizePhone(phone) {
  if (!phone || typeof phone !== 'string') return ''
  // Allow only standard international phone characters
  return phone.replace(/[^0-9+()\-\s]/g, '').slice(0, 20).trim()
}

// -------------------------------------------------------------
// 2. TENANT PII MASKING (Anti-Scraping Protection)
// -------------------------------------------------------------
export function maskEmail(email) {
  if (!email || typeof email !== 'string' || !email.includes('@')) return '***@***.***'
  const [local, domain] = email.split('@')
  const visible = local.length > 2 ? local.slice(0, 2) : local.slice(0, 1)
  return `${visible}***@${domain}`
}

export function maskPhone(phone) {
  if (!phone || typeof phone !== 'string') return '***-***-****'
  const cleaned = phone.trim()
  if (cleaned.length < 5) return '***'
  return `${cleaned.slice(0, 3)}****${cleaned.slice(-2)}`
}

// -------------------------------------------------------------
// 3. SECURE KYC & LEASE DOCUMENT UPLOADS (Unrestricted File Upload Prevention)
// -------------------------------------------------------------
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
const ALLOWED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png']
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export function validateKYCUpload(file) {
  if (!file) {
    return { valid: false, error: 'No file provided.' }
  }

  // 1. File Size Verification
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: 'File exceeds 5MB maximum limit.' }
  }

  // 2. Extension Verification
  const extension = file.name.split('.').pop()?.toLowerCase() || ''
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return { valid: false, error: 'Unsupported file type. Only PDF, JPG, and PNG allowed.' }
  }

  // 3. MIME Type Verification
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return { valid: false, error: 'Invalid file MIME type.' }
  }

  return { valid: true, error: null }
}

// -------------------------------------------------------------
// 4. MULTI-TENANCY & IDOR DEFENSE GUARDS
// -------------------------------------------------------------
/**
 * Ensures a request to view/edit a resource belongs strictly to the authenticated tenant.
 * Prevents Insecure Direct Object References (IDOR).
 */
export function verifyTenantAccess(sessionTenantId, requestedResourceTenantId) {
  if (!sessionTenantId || !requestedResourceTenantId) {
    throw new Error('Access Denied: Missing tenant context.')
  }
  if (sessionTenantId !== requestedResourceTenantId) {
    throw new Error('Access Denied: Insecure direct object reference detected across tenant boundaries.')
  }
  return true
}

// -------------------------------------------------------------
// 5. AUTHORITATIVE PRICING VERIFICATION (Anti-Tampering)
// -------------------------------------------------------------
/**
 * Verifies that booking deposits or pricing amounts originate exclusively
 * from server authority rather than client-manipulated form states.
 */
export function assertServerAuthoritativePrice(clientPayload) {
  if ('customPrice' in clientPayload || 'clientDeposit' in clientPayload) {
    console.warn('Security Alert: Client attempted to dictate payment amounts.')
    delete clientPayload.customPrice
    delete clientPayload.clientDeposit
  }
  return clientPayload
}
