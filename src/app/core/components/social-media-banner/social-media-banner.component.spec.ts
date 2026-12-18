import { TestBed } from '@angular/core/testing';
import { VerticalBannerComponent } from './social-media-banner.component';

describe('VerticalBannerComponent', () => {
  function links(): HTMLAnchorElement[] {
    const fixture = TestBed.createComponent(VerticalBannerComponent);
    fixture.detectChanges();
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'));
  }

  it('should render LinkedIn, GitHub, Instagram and email links', () => {
    expect(links().map((link) => link.getAttribute('aria-label'))).toEqual([
      'LinkedIn',
      'GitHub',
      'Instagram',
      'Email',
    ]);
  });

  it('should give every icon link an accessible name and hide the decorative image', () => {
    for (const link of links()) {
      expect(link.getAttribute('aria-label')).toBeTruthy();
      expect(link.querySelector('img')?.getAttribute('alt')).toBe('');
    }
  });

  it('should open external sites safely and the email with mailto', () => {
    const [linkedin, github, instagram, email] = links();

    for (const external of [linkedin, github, instagram]) {
      expect(external.target).toBe('_blank');
      expect(external.rel).toContain('noopener');
    }
    expect(email.getAttribute('href')).toMatch(/^mailto:/);
  });
});
