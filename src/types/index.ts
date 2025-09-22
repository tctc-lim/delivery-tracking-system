// @/types/index.ts
export interface Delivery {
  id: string;
  item_name: string;
  item_id: string; // Added to link to item
  weight: number;
  delivered: boolean;
  agent_id: string;
  agent_name: string; // For display
  start_date: Date;
  expected_delivery_date: Date;
  delivery_location: string;
  comments?: string;
  status: 'Pending' | 'In Transit' | 'Completed' | 'Rejected';
  created_at: Date;
  document_url?: string;
  updates?: { timestamp: Date; location: string; comment?: string }[];
}

export interface Item {
  id: string;
  name: string;
  weight: number;
  color: string;
  size: string;
  description?: string;
  status?: 'delivered' | 'pending' | 'in-transit';
}

export interface Profile {
  id: string;
  name?: string;
  avatar_url?: string;
  email: string;
  role: 'admin' | 'agent';
  phone_number: string;
  gender: 'male' | 'female' | 'other';
  date_of_birth: Date;
  age: number;
  height: number; // in cm
  created_at: Date;

  // Legacy single guarantor fields (kept optional for backward compatibility)
  guarantor_name?: string;
  guarantor_phone?: string;

  // New, richer profile fields used in mock data
  signature_url?: string;
  documents_urls?: string[];
  guarantors?: Array<{
    name: string;
    phone: string;
    signature_url?: string;
    documents_urls?: string[];
  }>;
}