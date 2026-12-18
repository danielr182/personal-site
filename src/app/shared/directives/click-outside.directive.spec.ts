import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ClickOutsideDirective } from './click-outside.directive';

@Component({
    imports: [ClickOutsideDirective],
    template: '<div id="inside" (appClickOutside)="clicks = clicks + 1">inside</div><div id="outside">outside</div>'
})
class HostComponent {
  clicks = 0;
}

describe('ClickOutsideDirective', () => {
  it('should emit only for clicks outside the element', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLElement>('#inside')!.click();
    expect(fixture.componentInstance.clicks).toBe(0);

    element.querySelector<HTMLElement>('#outside')!.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
