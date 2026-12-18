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

    expect(expanded).toEqual(['true', 'false', 'false', 'false', 'false']);
  });

  it('should toggle the details of a role', () => {
    const { fixture, buttons } = setup();

    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');
    expect(buttons[1].textContent).toContain('Hide details');

    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[1].getAttribute('aria-expanded')).toBe('false');
    expect(buttons[1].textContent).toContain('Show details');
  });

  it('should toggle with the company logo too', () => {
    const { fixture, element, buttons } = setup();

    element.querySelectorAll<HTMLElement>('.company-logo')[1].click();
    fixture.detectChanges();

    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');
  });

  it('should link every button to its details panel and hide collapsed ones', () => {
    const { element, buttons } = setup();

    buttons.forEach((button, index) => {
      const panel = element.querySelector(`#${button.getAttribute('aria-controls')}`)!;
      expect(panel).not.toBeNull();
      expect(panel.classList.contains('invisible')).toBe(index !== 0);
    });
  });

  it('should always show the date as month and year', () => {
    const { element, component } = setup();
    const dates = Array.from(element.querySelectorAll('h3 button > span:first-child'), (span) =>
      span.textContent!.trim(),
    );

    expect(dates).toEqual(component.workExperiences.map((job) => `${job.startMonth} ${job.startYear}`));
  });

  it('should list the roles from newest to oldest', () => {
    const { component } = setup();
    const years = component.workExperiences.map((job) => Number(job.startYear));

    expect(years).toEqual([...years].sort((a, b) => b - a));
  });
});
