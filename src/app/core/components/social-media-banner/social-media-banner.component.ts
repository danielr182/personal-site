import { Component } from '@angular/core';

@Component({
    selector: 'app-social-media-banner',
    imports: [],
    templateUrl: './social-media-banner.component.html',
    styleUrl: './social-media-banner.component.scss'
})
export class VerticalBannerComponent {
  readonly socialItems: { icon: string; label: string; link: string }[] = [
    {
      icon: 'linkedin.svg',
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/danielr182',
    },
    {
      icon: 'github.svg',
      label: 'GitHub',
      link: 'https://github.com/danielr182',
    },
    {
      icon: 'instagram.svg',
      label: 'Instagram',
      link: 'https://www.instagram.com/danielrodr1guezm',
    },
    {
      icon: 'mail.svg',
      label: 'Email',
      link: 'mailto:daniel.rodriguez182@gmail.com',
    },
  ];
}
