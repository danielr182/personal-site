import { TestBed } from '@angular/core/testing';
import { StarCanvasComponent } from './star-canvas.component';

describe('StarCanvasComponent', () => {
  function setup(reducedMotion: boolean) {
    spyOn(window, 'matchMedia').and.returnValue({ matches: reducedMotion } as MediaQueryList);
    const request = spyOn(window, 'requestAnimationFrame').and.returnValue(42);
    const cancel = spyOn(window, 'cancelAnimationFrame');
    const fixture = TestBed.createComponent(StarCanvasComponent);
    fixture.detectChanges();
    return { fixture, request, cancel, canvas: (fixture.nativeElement as HTMLElement).querySelector('canvas')! };
  }

  it('should size the canvas to the window', () => {
    const { canvas } = setup(false);

    expect(canvas.width).toBe(window.innerWidth);
    expect(canvas.height).toBe(window.innerHeight);
  });

  it('should animate and stop the animation when destroyed', () => {
    const { fixture, request, cancel } = setup(false);
    expect(request).toHaveBeenCalled();

    fixture.destroy();

    expect(cancel).toHaveBeenCalledWith(42);
  });

  it('should draw a still sky when the user prefers reduced motion', () => {
    const { fixture, request, cancel } = setup(true);

    fixture.destroy();

    expect(request).not.toHaveBeenCalled();
    expect(cancel).not.toHaveBeenCalled();
  });

  it('should only redraw when the width changes', () => {
    const { fixture, canvas } = setup(false);
    const context = canvas.getContext('2d')!;
    const clear = spyOn(context, 'clearRect').and.callThrough();

    fixture.componentInstance.onResize();
    expect(clear).not.toHaveBeenCalled();

    canvas.width = 1;
    (fixture.componentInstance as unknown as { width: number }).width = 1;
    fixture.componentInstance.onResize();
    expect(clear).toHaveBeenCalled();
    expect(canvas.width).toBe(window.innerWidth);
  });
});
