import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'lsdb';
  arrow: any;

  @HostListener('window:scroll') onscroll() {
    this.arrow = document.getElementById("movetop");
    if(window.scrollY > 200) {
      this.arrow.style.display = "block";
    } else {
      this.arrow.style.display = "none";

    }
  }
  topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }
}