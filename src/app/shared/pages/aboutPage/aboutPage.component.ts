import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'shared-about-page',
  // standalone: true,
  // imports: [],
  template: `<p>aboutPage works!</p>`,
  styles: `
    :host {
      display: block;
    }
  `,
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent { }
