export interface WorkExperience {
  activities: string[];
  company: string;
  /** Leave both end fields empty for the current role */
  endMonth?: string;
  endYear?: string;
  img: string;
  industries?: string;
  isCollapsed: boolean;
  jobTitle: string;
  startMonth: string;
  startYear: string;
  technologies?: string[];
}
