import { Component, inject } from '@angular/core';
import { NewsService } from '../../service/news.service';

@Component({
  imports: [],
  selector: 'app-placeholder',
  styleUrl: './placeholder.component.scss',
  templateUrl: './placeholder.component.html',
})
export class PlaceholderComponent {
  newsService=inject(NewsService)
}
