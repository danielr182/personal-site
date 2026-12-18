import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WorkExperience } from '../../../core/interfaces/work-experience';

@Component({
    selector: 'app-experience',
    imports: [CommonModule],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  readonly workExperiences: WorkExperience[] = [
    {
      activities: [
        'Led the frontend architecture and delivery of Mawish, a voice-driven hospitality platform, working with the CEO on the product scope for hotel pilots',
        'Built the web applications for hotel staff and guests with React 19, Next.js 16 (App Router, Server Components, SSR) and TypeScript, including real-time order flows with server-sent events and TanStack Query',
        'Contributed to the multi-tenant FastAPI backend (JWT auth, RBAC, PostgreSQL, Redis) and to the Docker Compose environment',
        'Collaborated with the hardware team on device integration (ESP32, MQTT) and with the team on speech-to-text (Whisper) and LLM agent workflows',
      ],
      company: 'Mawish',
      endMonth: undefined,
      endYear: undefined,
      img: 'mawish.svg',
      industries: 'Hospitality',
      isCollapsed: false,
      jobTitle: 'Partner · Product & Full-Stack Engineer',
      startMonth: 'Jan',
      startYear: '2024',
      technologies: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker Compose', 'MQTT', 'Whisper', 'LLM agents'],
    },
    {
      activities: [
        'Led a core team of 8 Angular developers, acting as the primary technical point of contact for the client',
        'Drove a major refactoring and modernization initiative to decouple the platform from large third-party dependencies (jQuery, PrototypeJS)',
        'Implemented a stable hybrid application model where newly refactored Angular 18 components coexist with the legacy codebase (PHP/AngularJS)',
        'Used AI-driven workflows and Claude Code to accelerate the refactoring, streamline the legacy code decoupling and boost test coverage',
        'Developed and maintained in-house Angular libraries to standardize business logic and reusable components across all e-learning products',
        'Enforced WCAG accessibility standards across the refactored solutions, ensuring full educational software compliance',
        'Conducted technical interviews for new candidates and led team onboarding and ongoing code reviews',
      ],
      company: 'Intive',
      endMonth: 'Nov',
      endYear: '2026',
      img: 'intive.png',
      industries: 'E-Learning',
      isCollapsed: true,
      jobTitle: 'Senior Software Engineer',
      startMonth: 'Aug',
      startYear: '2024',
      technologies: ['TypeScript', 'JavaScript', 'Angular 18', 'Claude Code', 'AngularJS', 'PHP', 'Angular Material', 'Sass', 'Jasmine/Karma', 'GCP', 'GitLab'],
    },
    {
      activities: [
        "Developed and delivered 4 enterprise transportation applications, replacing the client's legacy systems with Angular (12-15) and Angular Material under SOLID and Clean Code principles",
        'Upgraded Angular v9 apps to v15',
        'Authored shared Angular libraries used across multiple internal web applications, reducing code duplication',
        'Recommended architectural and UI solutions for a streamlined, user-friendly enterprise interface',
        'Performed bug fixes and code reviews, and managed unit test suites with Karma and Jasmine',
        'Implemented automated testing pipelines with Protractor within fast-paced Agile-Scrum teams',
      ],
      company: 'Perficient',
      endMonth: 'Oct',
      endYear: '2023',
      img: 'perficient.png',
      industries: 'Transportation',
      isCollapsed: true,
      jobTitle: 'Front-end Software Engineer',
      startMonth: 'Jul',
      startYear: '2021',
      technologies: ['JavaScript', 'TypeScript', 'Angular 12-15', 'Redux', 'Angular Material', 'Sass', 'Git', 'Jasmine', 'Protractor', 'Oracle DB', 'GCP', 'TeamCity', 'Bitbucket'],
    },
    {
      activities: [
        'Got a promotion from SSR Adv to SR',
        'Designed and proposed a solution to decouple a monolithic application into a micro-frontend architecture, greatly facilitating development, scalability and maintenance',
        'Developed core features in client web applications using Angular 9, Bootstrap and Java Spring, following Clean Code and SOLID principles',
        'Performed bug fixes and code reviews, and managed unit test suites with Jasmine and automated test flows with Protractor',
      ],
      company: 'Globant',
      endMonth: 'Jun',
      endYear: '2021',
      img: 'globant.png',
      industries: 'Marketing, Insurance',
      isCollapsed: true,
      jobTitle: 'Web UI developer',
      startMonth: 'Jul',
      startYear: '2019',
      technologies: ['JavaScript', 'TypeScript', 'Angular 9', 'Bootstrap', 'Sass', 'Git', 'Jasmine', 'Protractor', 'Oracle DB', 'Jenkins'],
    },
    {
      activities: [
        'Created scalable web applications on WebLogic Server using TypeScript (Angular 2+ through v5+) and Bootstrap (v3, v4)',
        'Implemented a web application on Node.js using IBM Bluemix (PaaS) with AngularJS and Angular Material, integrating native Bluemix cloud services',
        'Developed RESTful services with the Spring Framework (Java) for enterprise banking solutions',
        'Coached junior web developers on the team, enforcing best practices, code reviews and Agile-Scrum methodologies',
      ],
      company: 'IBM',
      endMonth: 'Jun',
      endYear: '2019',
      img: 'ibm.png',
      industries: 'Banking',
      isCollapsed: true,
      jobTitle: 'Application Developer',
      startMonth: 'Jan',
      startYear: '2016',
      technologies: ['JavaScript', 'TypeScript', 'AngularJS', 'Angular 2-5', 'Bootstrap', 'Git', 'Jasmine', 'Oracle DB'],
    },
    {
      activities: [
        'Led functional testing teams and implemented formal testing processes for major enterprise and electoral clients',
        'Managed software testing projects end-to-end, including feasibility analysis, effort sizing and test estimation',
        'Designed and executed functional/regression test flows, bug lifecycle tracking and system simulations for Colombian electoral software',
      ],
      company: 'IBM',
      endMonth: 'Dec',
      endYear: '2015',
      img: 'ibm.png',
      industries: 'Enterprise, Electoral',
      isCollapsed: true,
      jobTitle: 'Test Specialist',
      startMonth: 'Aug',
      startYear: '2010',
    },
  ];

  // Split in two so that a narrow screen breaks the line between both dates, not inside one of them
  periodStart(job: WorkExperience): string {
    return `${job.startMonth} ${job.startYear} –`;
  }

  periodEnd(job: WorkExperience): string {
    return job.endYear ? `${job.endMonth} ${job.endYear}` : 'Present';
  }

  toggleWorkExperience(workExperience: WorkExperience): void {
    workExperience.isCollapsed = !workExperience.isCollapsed;
  }
}
