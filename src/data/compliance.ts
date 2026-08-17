import { StateLegalInfo } from '../types';

export const INDIAN_STATES_COMPLIANCE: Record<string, StateLegalInfo> = {
  'Karnataka': {
    state: 'Karnataka',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Standard excise duty applied. Same-day concierge delivery available in Bengaluru.'
  },
  'Maharashtra': {
    state: 'Maharashtra',
    minAge: 25,
    deliveryAllowed: true,
    note: 'Legal drinking age is 25 for distilled spirits (21 for mild beer/wine). Digital excise pass issued automatically.'
  },
  'Delhi NCR': {
    state: 'Delhi NCR',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Delivery and boutique collection available across Delhi, Noida, & Gurugram.'
  },
  'Goa': {
    state: 'Goa',
    minAge: 18,
    deliveryAllowed: true,
    note: 'Legal drinking age is 18. Direct craft distillery dispatch and resort delivery permitted.'
  },
  'Telangana': {
    state: 'Telangana',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Hyderabad metropolitan concierge delivery within 3 hours.'
  },
  'West Bengal': {
    state: 'West Bengal',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Licensed home delivery available in Kolkata & surrounding districts.'
  },
  'Haryana': {
    state: 'Haryana',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Instant dispatch in Gurugram, Faridabad, & Panchkula.'
  },
  'Tamil Nadu': {
    state: 'Tamil Nadu',
    minAge: 21,
    deliveryAllowed: true,
    note: 'Legal drinking age is 21. Boutique partner concierge and tasting lounge allocations.'
  },
  'Kerala': {
    state: 'Kerala',
    minAge: 23,
    deliveryAllowed: true,
    note: 'Legal drinking age is 23. Compliant with State Beverages Corporation guidelines.'
  },
  'Punjab': {
    state: 'Punjab',
    minAge: 25,
    deliveryAllowed: true,
    note: 'Legal drinking age is 25. Licensed delivery in Chandigarh, Ludhiana, & Amritsar.'
  },
  'Rajasthan': {
    state: 'Rajasthan',
    minAge: 18,
    deliveryAllowed: true,
    note: 'Legal drinking age is 18. Heritage boutique delivery in Jaipur, Udaipur, & Jodhpur.'
  }
};

export const POPULAR_PINCODES: Record<string, { city: string; state: string; deliveryTime: string; available: boolean }> = {
  '560001': { city: 'Bengaluru Central', state: 'Karnataka', deliveryTime: 'Express 90 Mins Concierge', available: true },
  '560034': { city: 'Koramangala, Bengaluru', state: 'Karnataka', deliveryTime: 'Express 60 Mins Concierge', available: true },
  '560038': { city: 'Indiranagar, Bengaluru', state: 'Karnataka', deliveryTime: 'Express 45 Mins Concierge', available: true },
  '400001': { city: 'South Mumbai', state: 'Maharashtra', deliveryTime: 'Same Day Evening Delivery', available: true },
  '400050': { city: 'Bandra West, Mumbai', state: 'Maharashtra', deliveryTime: 'Express 2 Hours Concierge', available: true },
  '110001': { city: 'Connaught Place, New Delhi', state: 'Delhi NCR', deliveryTime: 'Express 90 Mins Concierge', available: true },
  '122002': { city: 'Cyber City, Gurugram', state: 'Haryana', deliveryTime: 'Express 45 Mins Concierge', available: true },
  '500033': { city: 'Jubilee Hills, Hyderabad', state: 'Telangana', deliveryTime: 'Express 60 Mins Concierge', available: true },
  '700016': { city: 'Park Street, Kolkata', state: 'West Bengal', deliveryTime: 'Same Day Concierge', available: true },
  '403001': { city: 'Panaji, Goa', state: 'Goa', deliveryTime: 'Express 30 Mins Distillery Run', available: true },
  '600028': { city: 'R.A. Puram, Chennai', state: 'Tamil Nadu', deliveryTime: 'Scheduled Next-Day Dispatch', available: true },
  '302001': { city: 'C-Scheme, Jaipur', state: 'Rajasthan', deliveryTime: 'Same Day Concierge', available: true },
};
