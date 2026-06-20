export interface Zadatak {
  id: number;
  projektId: number;
  opis: string;
  status: number;
  prioritet: number;
}

export const STATUS_LABELE: Record<number, string> = {
  0: 'Novo',
  1: 'U toku',
  2: 'Završeno'
};

export const PRIORITET_LABELE: Record<number, string> = {
  0: 'Nizak',
  1: 'Srednji',
  2: 'Visok'
};

export const STATUS_OPCIJE = [
  { vrednost: 0, labela: 'Novo' },
  { vrednost: 1, labela: 'U toku' },
  { vrednost: 2, labela: 'Završeno' }
];

export const PRIORITET_OPCIJE = [
  { vrednost: 0, labela: 'Nizak' },
  { vrednost: 1, labela: 'Srednji' },
  { vrednost: 2, labela: 'Visok' }
];