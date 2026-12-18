import { TestBed } from '@angular/core/testing';
import { WorkComponent } from './work.component';

describe('WorkComponent', () => {
  let component: WorkComponent;
  let element: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(WorkComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
    element = fixture.nativeElement;
  });

  it('should render a card for every project', () => {
    const names = Array.from(element.querySelectorAll('h3'), (title) => title.textContent!.trim());

    expect(names).toEqual(component.myWorks.map((work) => work.name));
  });

  it('should give every link an accessible name and open it safely', () => {
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('a'));

    expect(links.length).toBeGreaterThan(component.myWorks.length);
    for (const link of links) {
      expect(link.getAttribute('aria-label')).toBeTruthy();
      expect(link.target).toBe('_blank');
      expect(link.rel).toContain('noopener');
    }
  });

  it('should describe each screenshot and load it lazily', () => {
    const screenshots = element.querySelectorAll<HTMLImageElement>('a.card-img img');

    expect(screenshots.length).toBe(component.myWorks.length);
    screenshots.forEach((image, index) => {
      expect(image.alt).toBe(`Screenshot of ${component.myWorks[index].name}`);
      expect(image.getAttribute('loading')).toBe('lazy');
    });
  });

  it('should only reference https links and images that exist as webp', () => {
    for (const work of component.myWorks) {
      expect(work.url).toMatch(/^https:\/\//);
      expect(work.image).toMatch(/\.webp$/);
      work.links.forEach((link) => expect(link.url).toMatch(/^https:\/\//));
    }
  });
});
