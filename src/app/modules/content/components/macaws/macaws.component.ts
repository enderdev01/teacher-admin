import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-macaws',
  templateUrl: './macaws.component.html',
  styleUrls: ['./macaws.component.scss'],
})
export class MacawsComponent implements OnInit {
  macawsContent: any;
  gameSelected: any;
  imageSelected: any;
  descriptionGame: any;
  descriptionImage: any;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    const datos = {
      contentTypeId: 'UM',
    };
    this.getContent(datos);
  }

  getContent(data: any) {
    this.apiService.getContent(data).subscribe((data) => {
      this.macawsContent = data.data;
      console.log('CONTENT', this.macawsContent);
    });
  }

  openPdf(url: any) {
    window.open(url, '_blank');
    this.gameSelected = null;
    this.descriptionGame = null;
    this.imageSelected = null;
    this.descriptionImage = null;
  }

  selectGame(embed: any, desc: any) {
    this.gameSelected = embed;
    this.descriptionGame = desc;
    this.imageSelected = null;
    this.descriptionImage = null;
  }

  selectImage(embed: any, desc: any) {
    this.gameSelected = null;
    this.descriptionGame = null;
    this.imageSelected = embed;
    this.descriptionImage = desc;
  }
  openContent(embed: any, desc: any, type: any) {
    if (type === 3) {
      this.gameSelected = null;
      this.descriptionGame = null;
      this.imageSelected = embed;
      this.descriptionImage = desc;
    } else if (type === 4) {
      window.open(embed, '_blank');
    } else {
      this.gameSelected = embed;
      this.descriptionGame = desc;
      this.imageSelected = null;
      this.descriptionImage = null;
    }
  }

  openDocument(url: any) {
    window.open(url, '_blank');
  }
}
