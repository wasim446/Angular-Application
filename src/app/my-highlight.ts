import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appMyHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',   // listen for mouse enter
    '(mouseleave)': 'onMouseLeave()',   // listen for mouse leave
    '[style.backgroundColor]': 'bgColor' // bind background color
  }
})
export class MyHighlight {

  constructor(private el: ElementRef) { }

  bgColor = '';

  onMouseEnter() {
    this.bgColor = 'yellow';  // change background
  }

  onMouseLeave() {
    this.bgColor = '';        // reset background
  }

}
