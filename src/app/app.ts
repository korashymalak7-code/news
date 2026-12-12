import { Component, inject, input, signal } from '@angular/core';
import{NewsListComponent} from './component/news-list/news-list.component';
import { NewsService } from './service/news.service';
import { NewsComponent } from './component/news/news.component';

@Component({
  imports: [NewsListComponent, NewsComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  newsService = inject<any>(NewsService);

}
