import { Component, inject } from '@angular/core';
import { NewsService } from '../../service/news.service';

@Component({
  imports: [],
  selector: 'app-news-info',
  styleUrl: './news-info.component.scss',
  templateUrl:'./news-info.component.html',
})
export class NewsInfoComponent {
    newsService=inject(NewsService);
}
