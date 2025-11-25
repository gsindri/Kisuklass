import { Character, Mission } from './types';

// --- ASSETS ---
// PASTE YOUR MAP URL HERE. 
// If using Google Drive, ensure it is a "Direct Link". 
// Current fallback: A high-res dark city wireframe-style image.
export const MAP_ASSET_URL = 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2670&auto=format&fit=crop';

export const CHARACTERS: Character[] = [
  {
    id: 'c1',
    name: 'Lovísa',
    class: 'The Matriarch',
    bio: 'A veteran of the Reykjavik underground. She controls the node network with an iron claw and a charming purr.',
    stats: { Feral: 8, Cunning: 9, Speed: 6, Charm: 10, Tech: 4 },
    avatar: 'https://picsum.photos/id/40/200/200',
    inventory: ['Neural Link', 'Fish Treats', 'Smoke Bomb']
  },
  {
    id: 'c2',
    name: 'Dagfinnur',
    class: 'Netrunner',
    bio: 'He may look sleepy, but his connection to the mainframe is faster than light. Avoids physical conflict.',
    stats: { Feral: 3, Cunning: 10, Speed: 4, Charm: 5, Tech: 9 },
    avatar: 'https://picsum.photos/id/64/200/200',
    inventory: ['Data Spike', 'Energy Drink', 'Tablet']
  },
  {
    id: 'c3',
    name: 'Birkir',
    class: 'Enforcer',
    bio: 'Heavy muscle. If a door needs opening or a dog needs chasing, Birkir is your guy.',
    stats: { Feral: 10, Cunning: 4, Speed: 8, Charm: 2, Tech: 2 },
    avatar: 'https://picsum.photos/id/65/200/200',
    inventory: ['Claw Sharpeners', 'Heavy Armor', 'Catnip']
  }
];

export const MISSIONS: Mission[] = [
  {
    id: 'm1',
    name: 'Harbor Raid',
    description: 'Infiltrate the automated fish factory. Avoid sentinel drones and secure the cargo.',
    riskLevel: 'Medium',
    coordinates: { top: '35%', left: '25%' },
    requiredStats: { Feral: 7, Speed: 7, Tech: 2 }
  },
  {
    id: 'm2',
    name: 'Data Heist',
    description: 'Extract encrypted keys from the Corp Tower server room.',
    riskLevel: 'High',
    coordinates: { top: '45%', left: '65%' },
    requiredStats: { Tech: 9, Cunning: 8 }
  },
  {
    id: 'm3',
    name: 'Street Patrol',
    description: 'Basic perimeter check. Keep the strays in line.',
    riskLevel: 'Low',
    coordinates: { top: '65%', left: '45%' },
    requiredStats: { Feral: 5, Charm: 5 }
  },
  {
    id: 'm4',
    name: 'Diplomatic Envoy',
    description: 'Negotiate treaty with the Uptown Persians.',
    riskLevel: 'High',
    coordinates: { top: '25%', left: '55%' },
    requiredStats: { Charm: 9, Cunning: 7 }
  }
];