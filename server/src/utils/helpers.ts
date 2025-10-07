import { logger } from '@/config/logger';

class Helpers {
  // Safe JSON parse function to handle invalid JSON
  safeJsonParse = (str: string): any[] => {
    try {
      return JSON.parse(str);
    } catch (error) {
      logger.warn('Failed to parse JSON:', error);
      return [];
    }
  };

  // Parse array safely
  parseArray = (value: unknown): any[] => (Array.isArray(value) ? value : []);

  // Parse integer safely
  parseIntSafe = (value: unknown): number | null => (value ? parseInt(String(value)) : null);

  // Parse string safely
  parseString = (value: unknown): string | null => (value ? String(value) : null);

  // Parse boolean safely
  parseBoolean = (value: unknown): boolean => {
    if (value === undefined || value === null) return false;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      return value.toLowerCase() === 'yes' || value.toLowerCase() === 'true' || value === '1';
    }
    return false;
  };

  // Parse range to string
  parseRangeToString = (range: { min?: number; max?: number }): string | null => {
    return range?.min && range?.max ? `${range.min}-${range.max}` : null;
  };

  // Parse float safely
  parseFloatSafe = (value: unknown): number | null => (value ? parseFloat(String(value)) : null);

  // Get pagination metadata
  getPaginationMeta(totalCount: number, page: number, limit: number) {
    const totalPages = Math.ceil(totalCount / limit);
    return {
      currentPage: page,
      totalPages,
      itemsPerPage: limit,
      totalCount,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  // Helper function to parse text to array
  parseTextToArray(text: string | unknown): any[] {
    try {
      if (!text) return [];
      if (Array.isArray(text)) return text;
      return JSON.parse(text as string);
    } catch (error) {
      logger.warn('Failed to parse JSON text:', error);
      return [];
    }
  }

  // Transform given date to 'YYYY-MM-DD' format
  formatDateToYMD = (date: Date | string | number | null): string | null => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Transform given time to 24 hours format (HH:mm)
  formatTimeToHM = (time: Date | string | number | null): string | null => {
    if (!time) return null;
    const d =
      typeof time === 'string' && time.match(/^\d{2}:\d{2}/)
        ? new Date(`1970-01-01T${time}:00Z`)
        : new Date(time);
    if (isNaN(d.getTime())) return null;
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Helper for capitalizing first letter
  capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
}

export default new Helpers();
