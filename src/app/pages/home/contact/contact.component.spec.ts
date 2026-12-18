import { TestBed } from '@angular/core/testing';
import { ScreenUtils } from '../../../core/utils/screen-utils';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  it('should offer the email address as a mailto link', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('a.link')!;

    expect(link.getAttribute('href')).toMatch(/^mailto:.+@.+/);
    expect(link.textContent).toContain('@');
  });

  it('should scroll back to the top with the button', () => {
    const scroll = spyOn(ScreenUtils, 'goToSpecificElementById');
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[aria-label="Back to top"]')!.click();

    expect(scroll).toHaveBeenCalledOnceWith('home');
  });
});
