export type Section = "The Side" | "Back" | "Middle" | "Frozen" | "Produce";

export const SECTIONS: Section[] = [
  "The Side",
  "Back",
  "Middle",
  "Frozen",
  "Produce",
];

export interface ShoppingItem {
  id: string;
  name: string;
  section: Section;
  completed: boolean;
  createdAt: Date;
}
