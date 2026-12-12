import { DatePipe, SlicePipe } from '@angular/common';
import { Component, effect, inject, input } from '@angular/core';
import { NewsService } from '../../service/news.service';

@Component({
  imports: [SlicePipe,DatePipe],
  selector: 'app-news',
  styleUrl: './news.component.scss',
  templateUrl: './news.component.html',
})
export class NewsComponent {
  newsService=inject(NewsService);

  itemInfo = input.required<any>();

}
