export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  // Hỗ trợ số điện thoại Việt Nam (0xxxxxxxxx hoặc +84xxxxxxxxx, 9-12 ký tự số)
  const cleaned = phone.replace(/[\s.-]/g, '');
  const phoneRegex = /^(\+84|0)[0-9]{8,10}$/;
  return phoneRegex.test(cleaned);
}

export default {
  isValidEmail,
  isValidPhone,
};
