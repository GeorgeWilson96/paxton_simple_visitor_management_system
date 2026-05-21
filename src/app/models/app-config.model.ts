export interface Colours {
  topbar: string;
  checkInTile: string;
  checkOutTile: string;
  visitorTile: string;
  staffTile: string;
}

export interface AppConfig {
  title: string;
  logoUrl: string;
  colours: Colours;
}

export const DEFAULT_CONFIG: AppConfig = {
  title: 'Visitor Management',
  logoUrl: '',
  colours: {
    topbar:       '#3f51b5',
    checkInTile:  '#43a047',
    checkOutTile: '#fb8c00',
    visitorTile:  '#1e88e5',
    staffTile:    '#5e35b1',
  },
};
