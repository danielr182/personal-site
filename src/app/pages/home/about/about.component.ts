import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  /** Ordered by relevance; the icon is optional */
  readonly skills: { icon?: string; label: string }[] = [
    { icon: 'angular.svg', label: 'Angular' },
    { icon: 'react.svg', label: 'React' },
    { icon: 'nextjs.svg', label: 'Next.js' },
    { icon: 'typescript.svg', label: 'TypeScript' },
    { icon: 'javascript.svg', label: 'JavaScript' },
    { icon: 'html.svg', label: 'HTML5' },
    { icon: 'css.svg', label: 'CSS3' },
    { icon: 'sass.svg', label: 'Sass' },
    { icon: 'tailwind-css.svg', label: 'Tailwind CSS' },
    { icon: 'ngrx.svg', label: 'NgRx' },
    { icon: 'nodejs.svg', label: 'Node.js' },
    { icon: 'fastapi.svg', label: 'FastAPI' },
    { icon: 'postgresql.svg', label: 'PostgreSQL' },
    { icon: 'docker.svg', label: 'Docker' },
    { icon: 'googlecloud.svg', label: 'GCP' },
    { icon: 'git.svg', label: 'Git' },
    { icon: 'jasmine.svg', label: 'Jasmine/Karma' },
    { icon: 'claude.svg', label: 'Claude Code' },
    { label: 'OpenAI/Gemini APIs' },
  ];
}
