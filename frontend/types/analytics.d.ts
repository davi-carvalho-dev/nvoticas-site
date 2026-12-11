export {};

declare global {
  interface Window {
    NvTracking?: {
      trackLeadForm: () => void;
    };
  }
}
