// Replace with the email address used throughout your hiring process.
export const CANDIDATE_EMAIL = 'vishal.singh@gmail.com'

export function getAuthHeaders() {
  return {
    Authorization: `Bearer ${CANDIDATE_EMAIL}`,
    'Content-Type': 'application/json',
  }
}
