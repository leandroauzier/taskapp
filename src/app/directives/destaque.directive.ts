import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appDestaque]',
  standalone: true,
})
export class DestaqueDirective {
  private destacado: boolean = false;

  @HostBinding('style.--background')
  background: string = '';

  @HostBinding('style.fontWeight')
  fontWeight: string = 'normal';

  @HostListener('click')
  aoTocar() {
    this.destacado = !this.destacado;

    if (this.destacado) {
      this.background = '#d1f5d3';
      this.fontWeight = 'bold';
    } else {
      this.background = '';
      this.fontWeight = 'normal';
    }
  }
}