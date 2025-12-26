export {};

declare global {
  interface Window {
    _cf_beacon?: {
      push: (data: {
        type: string;
        url?: string;
      }) => void;
    };
  }
}
