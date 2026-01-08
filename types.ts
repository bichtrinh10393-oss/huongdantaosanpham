
export type Grade = 3 | 4 | 5;

export interface Step {
  id: number;
  text: string;
  illustration?: string;
  isDangerous?: boolean;
}

export interface Material {
  name: string;
  isRecycled: boolean;
  icon: string;
}

export interface Project {
  id: string;
  grade: Grade;
  name: string;
  description: string;
  materials: Material[];
  steps: Step[];
  safetyWarnings: string[];
  thumbnail: string;
}

export type ViewState = 'HOME' | 'PROJECT_LIST' | 'TUTORIAL' | 'REFLECTION';
