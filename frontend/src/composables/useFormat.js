/**
 * composables/useFormat.js
 * 
 * Shared formatting utilities untuk seluruh aplikasi.
 * Berisi helper format mata uang dan tanggal Indonesia.
 */

/**
 * Format number to Indonesian Rupiah currency
 * @param {number} amount 
 * @returns {string}
 */
export const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format date to local Indonesian format
 * @param {string|Date} date 
 * @returns {string}
 */
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(date))
}
