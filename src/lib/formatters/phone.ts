export function formatPhone(phone: string, locale: string) {
  if (locale !== 'fa') return phone

  const persianDigits = '۰۱۲۳۴۵۶۷۸۹'

  return phone.replace(/\d/g, (digit) => persianDigits.charAt(Number(digit)))
}
