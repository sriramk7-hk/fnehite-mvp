
export type FormField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'select' | 'date' | 'file' | 'signature' | 'geolocation' | 'static' | 'boolean' | 'password';
  required?: boolean;
  options?: string[];
  value?: string;
  placeholder?: string;
  maxLength?: number;
  [key: string]: any;
};

interface Fund {
  id: string;
  name: string;
  symbol: string;
  change: string;
  graphData?: number[];
}


export type { Fund };