/**
 * Valida si un string tiene formato de email razonable.
 * No intenta cumplir RFC 5322 completo — cubre casos habituales en apps.
 */
function isValidEmail(email) {
  if (typeof email !== "string") return false;
  if (email !== email.trim()) return false;

  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) return false;

  // Sin espacios; exactamente un @; parte local y dominio no vacías
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(trimmed)) return false;

  const [local, domain] = trimmed.split("@");

  if (local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (local.includes("..")) return false;

  const domainParts = domain.split(".");
  if (domainParts.some((part) => part.length === 0)) return false;
  if (domainParts[domainParts.length - 1].length < 2) return false;

  return true;
}

module.exports = { isValidEmail };
