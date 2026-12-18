import { TestBed } from '@angular/core/testing';
import { ScreenUtils } from '../../core/utils/screen-utils';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let observers: FakeIntersectionObserver[];
  let originalObserver: typeof IntersectionObserver;

  class FakeIntersectionObserver {
    observed: Element[] = [];
    disconnect = jasmine.createSpy('disconnect');
    unobserve = jasmine.createSpy('unobserve');

    constructor(public callback: IntersectionObserverCallback) {
      observers.push(this);
    }

    observe(element: Element): void {
      this.observed.push(element);
    }
  }

  beforeEach(() => {
    observers = [];
    originalObserver = window.IntersectionObserver;
    window.IntersectionObserver = FakeIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    window.IntersectionObserver = originalObserver;
  });

  function setup() {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('should render the four sections after the hero', () => {
    const { element } = setup();

    expect(['home', 'about', 'experience', 'work', 'contact'].every((id) => element.querySelector(`#${id}`))).toBeTrue();
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should reveal a section the first time it becomes visible', () => {
    const { element } = setup();
    const [observer] = observers;
    const section = element.querySelector('#about')!;
    expect(observer.observed).toContain(section);

    observer.callback([{ isIntersecting: false, target: section } as IntersectionObserverEntry], observer as never);
    expect(section.classList).not.toContain('appear');

    observer.callback([{ isIntersecting: true, target: section } as IntersectionObserverEntry], observer as never);
    expect(section.classList).toContain('appear');
    expect(observer.unobserve).toHaveBeenCalledWith(section);
  });

  it('should stop observing when destroyed', () => {
    const { fixture } = setup();

    fixture.destroy();

    expect(observers[0].disconnect).toHaveBeenCalled();
  });

  it('should scroll to the about section without changing the url', () => {
    const scroll = spyOn(ScreenUtils, 'goToSpecificElementById');
    const { element } = setup();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });

    element.querySelector('a.btn-primary')!.dispatchEvent(click);

    expect(scroll).toHaveBeenCalledOnceWith('about');
    expect(click.defaultPrevented).toBeTrue();
  });
});
