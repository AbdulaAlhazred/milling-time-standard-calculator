export interface MenuItem {
  id: 'openFile' | 'saveFile' | 'reports';
  title: string;
}

export interface HeaderProps {
  onOpenCalculation: () => void;
  onSaveCalculation: () => void;
  onOpenReports: () => void;
}
