export interface ShortUrl {
    _id: string;
    originalUrl: string;
    shortCode: string;
    customAlias: string | null;
    isActive: boolean;
    clickCount: number;
    qrCodeDataUrl: string | null;
    expiresAt: string | null;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface ClickEvent {
    _id: string;
    shortUrlId: string;
    ip: string | null;
    userAgent: string | null;
    referrer: string | null;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface ShortUrlAnalytics {
    shortUrl: ShortUrl;
    clicks: ClickEvent[];
  }