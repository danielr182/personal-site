import { TestBed } from '@angular/core/testing';
import { ExperienceComponent } from './experience.component';

describe('ExperienceComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(ExperienceComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      component: fixture.componentInstance,
      element,
      buttons: element.querySelectorAll<HTMLButtonElement>('h3 button'),
    };
  }

  it('should show only the current role by default', () => {
    const { buttons } = setup();
    const expanded = Array.from(buttons, (button) => button.getAttribute('aria-expanded'));

    expect(expanded).toEqual(['true', 'false', 'false', 'false', 'false', 'false']);
  });

  it('should toggle the details of a role', () => {
    const { fixture, buttons } = setup();

    buttons[2].click();
    fixture.detectChanges();
    expect(buttons[2].getAttribute('aria-expanded')).toBe('true');
    expect(buttons[2].textContent).toContain('Hide details');

    buttons[2].click();
    fixture.detectChanges();
    expect(buttons[2].getAttribute('aria-expanded')).toBe('false');
    expect(buttons[2].textContent).toContain('Show details');
  });

  it('should toggle with the company logo too', () => {
    const { fixture, element, buttons } = setup();

    element.querySelectorAll<HTMLElement>('.company-logo')[2].click();
    fixture.detectChanges();

    expect(buttons[2].getAttribute('aria-expanded')).toBe('true');
  });

  it('should link every button to its details panel and hide collapsed ones', () => {
    const { element, buttons } = setup();

    buttons.forEach((button, index) => {
      const panel = element.querySelector(`#${button.getAttribute('aria-controls')}`)!;
      expect(panel).not.toBeNull();
      expect(panel.classList.contains('invisible')).toBe(index !== 0);
    });
  });

  it('should show the period of every role, with Present for the current one', () => {
    const { element } = setup();
    const periods = Array.from(element.querySelectorAll('h3 button > span:first-child'), (span) =>
      span.textContent!.trim(),
    );

    expect(periods).toEqual([
      'Jan 2024 – Present',
      'Aug 2024 – Nov 2026',
      'Jul 2021 – Oct 2023',
      'Jul 2019 – Jun 2021',
      'Jan 2016 – Jun 2019',
      'Aug 2010 – Dec 2015',
    ]);
  });

  it('should show the industry and technologies of a role', () => {
    const { element } = setup();
    const details = element.querySelector('#experience-detail-1')!.textContent!;

    expect(details).toContain('Industry: E-Learning');
    expect(details).toContain('Technologies: TypeScript');
  });

  it('should list a role without technologies without an empty line', () => {
    const { element } = setup();

    expect(element.querySelector('#experience-detail-5')!.textContent).not.toContain('Technologies');
  });

  it('should list the roles from newest to oldest and only the first one without end date', () => {
    const { component } = setup();
    const years = component.workExperiences.map((job) => Number(job.startYear));

    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(component.workExperiences.filter((job) => !job.endYear).length).toBe(1);
    expect(component.workExperiences[0].endYear).toBeUndefined();
  });
});
