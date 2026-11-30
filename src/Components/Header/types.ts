export interface MenuItem {
  id: 'openFile' | 'saveFile';
  title: string;
}

export interface HeaderProps {
  onOpenCalculation: () => void;
  onSaveCalculation: () => void;
}
