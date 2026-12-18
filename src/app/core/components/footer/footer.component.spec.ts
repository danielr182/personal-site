import { TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  it('should show the current year and link to the repository', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;

    expect(link.textContent).toContain(`© ${new Date().getFullYear()}`);
    expect(link.getAttribute('href')).toBe('https://github.com/danielr182/personal-site');
  });
});
