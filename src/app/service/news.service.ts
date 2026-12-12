import { httpResource } from '@angular/common/http';
import { computed, debounced, effect, linkedSignal, Service, signal } from '@angular/core';

@Service()
export class NewsService {
  category=signal<string>("");

  currentNews = computed<any>(() => {
    return this.data.value()?.articles;
  });

  totalPages=computed<number>(()=>this.data.value()?.totalResults);

  page=signal(1);

  search=signal('');

  qDebounced=debounced(()=>this.search(),500)

  newsInfo=linkedSignal<any>(()=>this.currentNews()[0]);

  inputCategory=signal<any>("");

  data=httpResource<any>(() => ({
    url: 'https://newsapi.org/v2/top-headlines',
    params: {
      country: 'us',
      category:this.category(),
      q:this.qDebounced.value(),
      pageSize:7,
      page:this.page(),
      apiKey: '724f84d4adee48d0bad6db2eb1b3be4d',
    }
  }),{
    defaultValue:[{},{},{},{},{},{},{}],
      parse:(data :any)=>{
        // if(data.value().totalResults == this.totalPages){
        // }
        return data
      }
    });

  selectInput(category:HTMLSelectElement){
    console.log(category)
    this.inputCategory.set(category);
  }
  setCategory(category :string){
    console.log(this.inputCategory())
    console.log("ok");
    this.category.set(category);
    this.search.set('');
    this.page.set(1);
    if(this.inputCategory() instanceof HTMLSelectElement){
      this.inputCategory().value=category;
    }
  }

  changePage(page :number){
    this.page.set(page)
  }

  filterDate(category :string, search :string){
    this.category.set(category);
    this.search.set(search);
    this.page.set(1);
  }
}
