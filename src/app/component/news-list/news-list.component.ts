import { Component, computed, effect, inject } from '@angular/core';
import { NewsComponent } from './../news/news.component';
import { NewsService } from '../../service/news.service';
import { PaginationComponent } from '../pagination/pagination.component';
import { NewsInfoComponent } from '../news-info/news-info.component';
import { PlaceholderComponent } from '../placeholder/placeholder.component';

@Component({
  imports: [NewsComponent, PaginationComponent, NewsInfoComponent, PlaceholderComponent],
  selector: 'app-news-list',
  styleUrl: './news-list.component.scss',
  templateUrl:'./news-list.component.html',
})
export class NewsListComponent {
  newsService = inject<any>(NewsService);

  fireForm(e:Event,category:HTMLSelectElement,search:HTMLInputElement){
    e.preventDefault();
    this.newsService.filterDate(category.value,search.value);
  }

}
