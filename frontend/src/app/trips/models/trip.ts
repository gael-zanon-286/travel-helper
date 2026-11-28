export interface Trip {
  id?: number;
  name: string;
  startDate: Date;
  endDate: Date;
  previewImages?: { id: number; image: string }[];
}
