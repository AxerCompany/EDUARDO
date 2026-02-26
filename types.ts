
export interface FileRequirement {
  id: string;
  title: string;
  description: string;
  importance: 'critical' | 'important' | 'useful';
  icon: string;
  example: string;
}

export interface ReproductionAnalysis {
  summary: string;
  structure: string[];
  stylingHints: string[];
  techStack: string;
  estimatedComplexity: 'Easy' | 'Medium' | 'Hard';
}
