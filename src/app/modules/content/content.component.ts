import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.scss']
})
export class ContentComponent  implements OnInit {

  currentContent!: string;
  constructor(private apiService: ApiService) {}

  ngOnInit() {

  }

  getContent(data: any) {
    this.apiService.getContent(data).subscribe((data) => {
      console.log('CONTENT', data.data);
    });
  }

  obtainContent(id: number){
    const data = {contentTypeId: id}
  }
}