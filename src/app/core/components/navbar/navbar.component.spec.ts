import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ScreenUtils } from '../../utils/screen-utils';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    return { fixture, component: fixture.componentInstance, element: fixture.nativeElement as HTMLElement };
  }

  afterEach(() => (document.body.style.overflow = ''));

  it('should open the menu with its button and close it with Escape', fakeAsync(() => {
    const { fixture, element } = setup();
    const button = element.querySelector<HTMLButtonElement>('[aria-controls]')!;

    button.click();
    tick();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    tick();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.body.style.overflow).toBe('');
  }));

  it('should hide the side menu from the keyboard while it is closed', () => {
    const { element } = setup();

    expect(element.querySelector('#side-menu')!.classList).toContain('invisible');
  });

  it('should close the menu when clicking outside of it', fakeAsync(() => {
    const { fixture, component } = setup();
    component.setNavbarCollapsed(false);
    tick();
    fixture.detectChanges();

    document.body.click();
    tick();

    expect(component.isSideNavbarCollapsed).toBeTrue();
  }));

  it('should link each option to its section and scroll without changing the url', () => {
    const scroll = spyOn(ScreenUtils, 'goToSpecificElementById');
    const { element } = setup();
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('ul.hidden a.link'));
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#about', '#experience', '#work', '#contact']);

    links[2].dispatchEvent(click);

    expect(scroll).toHaveBeenCalledOnceWith('work');
    expect(click.defaultPrevented).toBeTrue();
  });

  it('should hide when scrolling down and reappear when scrolling up', () => {
    const { component } = setup();
    const scrollY = spyOnProperty(window, 'scrollY');

    scrollY.and.returnValue(300);
    component.onScroll();
    expect(component.isNavbarDisplayed).toBeFalse();

    scrollY.and.returnValue(200);
    component.onScroll();
    expect(component.isNavbarDisplayed).toBeTrue();

    scrollY.and.returnValue(0);
    component.onScroll();
    expect(component.isNavbarDisplayed).toBeTrue();
  });

  it('should go to the top from the logo button', () => {
    const scroll = spyOn(ScreenUtils, 'goToSpecificElementById');
    const { element } = setup();

    element.querySelector<HTMLButtonElement>('button[aria-label="Back to top"]')!.click();

    expect(scroll).toHaveBeenCalledOnceWith('home');
  });
});
