/**
 * Get month name from month number (0-11)
 */
export const getMonthName = (monthIndex: number): string => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[monthIndex];
};

/**
 * Get current month in YYYY-MM format
 */
export const getCurrentMonth = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

/**
 * Get month and year from YYYY-MM format
 */
export const parseMonth = (monthStr: string): { year: number; month: number; monthName: string } => {
  const [year, month] = monthStr.split('-').map(Number);
  return {
    year,
    month,
    monthName: getMonthName(month - 1)
  };
};

/**
 * Format month string for display (e.g., "January 2024")
 */
export const formatMonthDisplay = (monthStr: string): string => {
  const { year, monthName } = parseMonth(monthStr);
  return `${monthName} ${year}`;
};

/**
 * Generate array of last N months in YYYY-MM format
 */
export const getLastNMonths = (n: number): string[] => {
  const months: string[] = [];
  const now = new Date();
  
  for (let i = 0; i < n; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    months.push(`${year}-${month}`);
  }
  
  return months;
};

