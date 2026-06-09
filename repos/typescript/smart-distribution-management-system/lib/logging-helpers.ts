// Helper function to log activities throughout the application
import { logActivity } from './activity-logger';

export { logActivity };

// Middleware helper to extract IP and User Agent
export function getRequestMetadata(req: Request) {
  const headers = req.headers;
  const ipAddress = headers.get('x-forwarded-for') || headers.get('x-real-ip') || null;
  const userAgent = headers.get('user-agent') || null;

  return { ipAddress, userAgent };
}
