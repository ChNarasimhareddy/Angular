import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name:number=0
  value:number=0
  convert(){
    this.value=this.dollars * 85.12;
  }
}
