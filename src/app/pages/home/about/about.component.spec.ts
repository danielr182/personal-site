import { TestBed } from '@angular/core/testing';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let element: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('should list every skill with its name', () => {
    const labels = Array.from(element.querySelectorAll('li span'), (span) => span.textContent);

    expect(labels.length).toBe(10);
    expect(labels).toContain('JavaScript');
    expect(labels).toContain('TypeScript');
    expect(labels).toContain('Angular');
  });

  it('should describe the photo and keep skill icons decorative', () => {
    expect(element.querySelector('img[src*="intramuros"]')?.getAttribute('alt')).toContain('Daniel');
    const icons = element.querySelectorAll('li img');
    expect(icons.length).toBe(10);
    icons.forEach((icon) => expect(icon.getAttribute('alt')).toBe(''));
  });
});
