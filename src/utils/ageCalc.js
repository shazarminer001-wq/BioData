/**
 * Calculates the exact age from a date of birth string.
 * @param {string} dob - Date string in any format parseable by Date(), e.g. "2002-06-12"
 * @returns {string} - e.g. "2002-06-12 (Age: 23 years)" or "" if invalid
 */
export const formatDobWithAge = (dob) => {
  if (!dob) return '';
  const birth = new Date(dob);
  if (isNaN(birth.getTime())) return dob;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  // Format date as DD-MM-YYYY for display
  const day = String(birth.getDate()).padStart(2, '0');
  const month = String(birth.getMonth() + 1).padStart(2, '0');
  const year = birth.getFullYear();
  const formatted = `${day}-${month}-${year}`;

  return `${formatted} (Age: ${age} years)`;
};
