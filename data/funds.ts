
import { INVESTMENT_OPTIONS } from "@/constants/menu"


export interface Order {
  investmentType: string;
  fund?: any;
  selectedSIPScheme?: any;
  amount: number;
  installments?: number;
  premadeId?: string;
  bundleConstituents?: any;
}

const INVESTMENT_MENU = [{ name: "SIP", value: INVESTMENT_OPTIONS.SIP }, { name: "Lump Sum", value: INVESTMENT_OPTIONS.LUMPSUM }]

export { INVESTMENT_MENU }