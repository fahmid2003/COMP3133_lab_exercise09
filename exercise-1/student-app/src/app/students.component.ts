import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'students',
  template: `<h1>{{ getTitle() }} - {{ getCurrentDate() }}</h1>`
})
export class StudentsComponent {
  title = 'My List Of Students';

  getTitle() {
    return this.title;
  }

  getCurrentDate() {
    return new Date();
  }
}
