import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipeComponente } from './pipe-componente/pipe-componente';
import { MediaPipe } from './pipe/media-pipe';


@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, PipeComponente, MediaPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipe');
}
