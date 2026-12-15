export type Route =
  | { name: 'welcome' }
  | { name: 'setup'; editId?: string }
  | { name: 'home' }
  | { name: 'map' }
  | { name: 'lesson'; stage: string; lesson: number }
  | { name: 'quiz'; mode: 'practice' | 'review' | 'test'; stage: string; lesson?: number; ids: string[] }
  | { name: 'cert'; index: number }
  | { name: 'profile' }
  | { name: 'parent' };

export type Go = (r: Route) => void;
