// src/app/event.model.ts

export type EventType = 'Conférence' | 'Atelier' | 'Soirée' | 'Sport';
export type CategoryFilter = 'all' | 'conference' | 'atelier' | 'sport' | 'soiree';

export interface CampusEvent {
  id: number;
  title: string;
  date: string;
  type: EventType;
  capacity?: number; // Capacité optionnelle (absente)
  description: string;
}

export const MOCK_EVENTS: CampusEvent[] = [
  { id: 1, title: 'Intégration Rentrée', date: '2026-09-05', type: 'Soirée', capacity: 200, description: 'Soirée de bienvenue pour les nouveaux étudiants.' },
  { id: 2, title: 'Hackathon IA', date: '2026-10-15', type: 'Atelier', capacity: 50, description: '48h pour coder le meilleur projet avec une IA.' },
  { id: 3, title: 'Conférence Cybersécurité', date: '2026-11-02', type: 'Conférence', description: 'Sensibilisation aux failles de sécurité actuelles.' }, // Capacité absente
  { id: 4, title: 'Tournoi de Basket 3x3', date: '2026-11-20', type: 'Sport', capacity: 32, description: 'Tournoi annuel du campus en équipe.' },
  { id: 5, title: 'Atelier CV & LinkedIn', date: '2026-12-01', type: 'Atelier', capacity: 20, description: 'Optimisez vos profils professionnels avec des experts.' },
  { id: 6, title: 'Gala de Fin d\'Année', date: '2027-06-18', type: 'Soirée', capacity: 500, description: 'Le grand événement festif avant les vacances.' },
  { id: 7, title: 'Soirée Jazz Campus', date: '2027-01-22', type: 'Soirée', capacity: 180, description: 'Une soirée musicale avec des groupes de jazz du campus.' }
];

export const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  'all', 'conference', 'atelier', 'sport', 'soiree'
];

export function isCategoryFilter(value: string | null): value is CategoryFilter {
  return CATEGORY_FILTERS.some((category) => category === value);
}

export function filterEvents(
  events: readonly CampusEvent[],
  query: string,
  category: CategoryFilter
): readonly CampusEvent[] {
  const normalizedQuery = query.toLowerCase().trim();

  return events.filter((event) => {
    const matchesQuery = normalizedQuery === ''
      || event.title.toLowerCase().includes(normalizedQuery);

    const eventCategory = event.type === 'Conférence'
      ? 'conference'
      : event.type === 'Atelier'
        ? 'atelier'
        : event.type === 'Sport'
          ? 'sport'
          : 'soiree';

    const matchesCategory = category === 'all' || eventCategory === category;
    return matchesQuery && matchesCategory;
  });
}
