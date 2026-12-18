import { TestBed } from '@angular/core/testing';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let element: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('should list the skills in a single group, most relevant first', () => {
    const labels = Array.from(element.querySelectorAll('section li'), (item) => item.textContent!.trim());

    expect(labels.slice(0, 5)).toEqual(['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript']);
    expect(labels).toContain('Claude Code');
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('should describe the photo and keep skill icons decorative', () => {
    expect(element.querySelector('img[src*="intramuros"]')?.getAttribute('alt')).toContain('Daniel');
    const icons = element.querySelectorAll('section li img');
    expect(icons.length).toBe(18);
    icons.forEach((icon) => expect(icon.getAttribute('alt')).toBe(''));
  });
});
