import { ScreenUtils } from './screen-utils';

describe('ScreenUtils', () => {
  let target: HTMLElement;
  let scrollIntoView: jasmine.Spy;

  beforeEach(() => {
    target = document.createElement('div');
    target.id = 'screen-utils-target';
    scrollIntoView = spyOn(target, 'scrollIntoView');
    document.body.appendChild(target);
  });

  afterEach(() => target.remove());

  function mockReducedMotion(matches: boolean): void {
    spyOn(window, 'matchMedia').and.returnValue({ matches } as MediaQueryList);
  }

  it('should scroll smoothly to the element', () => {
    mockReducedMotion(false);

    ScreenUtils.goToSpecificElementById('screen-utils-target');

    expect(scrollIntoView).toHaveBeenCalledOnceWith({ behavior: 'smooth' });
  });

  it('should jump without animation when the user prefers reduced motion', () => {
    mockReducedMotion(true);

    ScreenUtils.goToSpecificElementById('screen-utils-target');

    expect(scrollIntoView).toHaveBeenCalledOnceWith({ behavior: 'auto' });
  });

  it('should do nothing when the element does not exist', () => {
    mockReducedMotion(false);

    expect(() => ScreenUtils.goToSpecificElementById('missing')).not.toThrow();
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
