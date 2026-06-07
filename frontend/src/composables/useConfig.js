/**
 * composables/useConfig.js
 * 
 * Centralized configuration constants for the application.
 * Uses environment variables from .env file.
 */

export const API_URL = import.meta.env.VITE_API_URL
export const BASE_URL = import.meta.env.VITE_BASE_URL

// Utility to get image URL with fallback
export const getImageUrl = (path) => {
  if (!path) return null
  // Replace backslashes with forward slashes for URL compatibility
  const cleanPath = path.replace(/\\/g, '/')
  return `${BASE_URL}/${cleanPath}`
}
