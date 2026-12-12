import { Component, computed, inject, signal } from '@angular/core';
import { NewsService } from '../../service/news.service';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.component.scss',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  newsService = inject<any>(NewsService);

  currentPage=signal(this.newsService.page());

  indicators=computed(()=>{
    let result=[],
    pages=Math.ceil(this.newsService.totalPages()/7);

    for(let i=1;i<=pages;i++){
      result.push({
        page:i,
        isActive:(this.currentPage()==i)
      })
    }
    return result;
  });

  changeActive(type:string){
    if(type=='next'){
      this.currentPage.update((val:number)=> val+1)
    }else{
      this.currentPage.update((val:number)=> val-1)
    }
  };

}
