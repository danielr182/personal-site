import { Component } from '@angular/core';
import { MyWork } from '../../../core/interfaces/my-work';

@Component({
    selector: 'app-work',
    imports: [],
    templateUrl: './work.component.html',
    styleUrl: './work.component.scss'
})
export class WorkComponent {
  private readonly mawishLandingUrl = 'https://mawish.co/';
  private readonly mawishDashboardUrl = 'https://dashboard.mawish.co/';
  private readonly difrutiUrl = 'https://difruti.com/';
  private readonly expensegerUrl = 'https://income-expense-app-danielr182s-projects.vercel.app/';
  private readonly adminproUrl = 'https://admin-angular-danielr182s-projects.vercel.app/';
  private readonly spotiUrl = 'https://spoti-danielr182s-projects.vercel.app/';
  readonly myWorks: MyWork[] = [
    {
      description: `A voice-driven AI platform for hotels. Guests wear a smart wristband and simply ask for room service, amenities or a spa booking, while hotel staff manage every request from a web dashboard. I led the frontend architecture and built the staff and guest web apps, working with the CEO on the product scope for the hotel pilots.`,
      image: 'mawish-landing.webp',
      links: [
        {
          icon: 'external-link.svg',
          label: 'landing page',
          text: 'Landing',
          url: this.mawishLandingUrl,
        },
        {
          icon: 'external-link.svg',
          label: 'staff dashboard (login required)',
          text: 'Dashboard (login)',
          url: this.mawishDashboardUrl,
        },
      ],
      name: 'Mawish',
      technologies: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Whisper', 'LLM agents'],
      url: this.mawishLandingUrl,
    },
    {
      description: `This website allows health lovers to order food preparations made from fruits. It allows people to 
        see the catalog of fruits, toppings, select and order preparations by calculating their price.`,
      image: 'difruti.webp',
      links: [
        {
          icon: 'external-link.svg',
          label: 'live site',
          url: this.difrutiUrl,
        },
      ],
      name: 'Difruti',
      technologies: ['Angular', 'Bootstrap', 'WhatsApp API', 'Mailchimp'],
      url: this.difrutiUrl,
    },
    {
      description: `This website allows users to manage medics and hospitals (CRUD). 
        It has a login function using credentials registered in the database or using Google identity. 
        The data is stored in a mongoDB through a node JS application that exposes a REST API. 
        For API authentication and information exchange the app uses JWT. An AdminPro template is used from wrappixel.`,
      image: 'adminpro.webp',
      links: [
        {
          icon: 'github.svg',
          label: 'source code',
          url: 'https://github.com/danielr182/adminAngular/',
        },
        {
          icon: 'github.svg',
          label: 'backend source code',
          url: 'https://github.com/danielr182/backend-server-adv/',
        },
        {
          icon: 'external-link.svg',
          label: 'live site',
          url: this.adminproUrl,
        },
      ],
      name: 'AdminPro',
      technologies: ['Angular', 'Node JS', 'MongoDB', 'Google Identity', 'JWT', 'Bootstrap'],
      url: this.adminproUrl,
    },
    {
      description: `This website allows users to track income and expenses. It has a login feature through Firebase. The data is stored in cloud firestore. 
        The app has internationalization, allowing users to select between English and Spanish.`,
      image: 'expenseger.webp',
      links: [
        {
          icon: 'github.svg',
          label: 'source code',
          url: 'https://github.com/danielr182/incomeExpenseApp/',
        },
        {
          icon: 'external-link.svg',
          label: 'live site',
          url: this.expensegerUrl,
        },
      ],
      name: 'Expenseger',
      technologies: ['Angular', 'Internationalization', 'NgRx', 'Bootstrap', 'Firebase', 'Chart.js'],
      url: this.expensegerUrl,
    },
    {
      description: `This website allows users to see the new releases in spotify. 
        Users can also search for a specific artist and check out their top tracks, as well as listen to their preview.`,
      image: 'spoti-app.webp',
      links: [
        {
          icon: 'github.svg',
          label: 'source code',
          url: 'https://github.com/danielr182/curso-Angular/tree/master/04-spotiapp/',
        },
        {
          icon: 'external-link.svg',
          label: 'live site',
          url: this.spotiUrl,
        },
      ],
      name: 'SpotiApp',
      technologies: ['Angular', 'Spotify API', 'RxJS', 'SCSS'],
      url: this.spotiUrl,
    },
  ];
}
