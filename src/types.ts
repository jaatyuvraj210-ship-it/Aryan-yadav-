/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  thumbnail: string;
  githubUrl: string;
  liveUrl?: string;
  
  // Project Details fields
  problemStatement: string;
  datasetInfo: string;
  cleaningProcess: string[];
  analysisSteps: string[];
  insights: string[];
  businessRecommendations: string[];
  visualizationsDescription: string;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'internship' | 'certification';
  title: string;
  organization: string;
  duration: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  skillsLearned: string[];
}
