export interface Lesson {
  name: string;
  timeRange: string;
}

export interface ScanFormProps {
  onScan: (id: string) => void;
}
