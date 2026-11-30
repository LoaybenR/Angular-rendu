import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {CommonModule} from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
@Component({
  selector: 'app-list-cof',
  imports: [FormsModule, CommonModule],
  templateUrl: './list-cof.html',
  styleUrl: './list-cof.css',
})
export class ListCof {
  searchTitle: string;
  list: Conference[];
  constructor(private conferenceService: ConferenceService) {
  }
  ngOnInit() {
    this.list = this.conferenceService.list;
  } 
  participate(conf: Conference):void {
    if (conf.nbrMax - conf.nbrReservation > 0) {
      conf.nbrReservation++;
    }}
  searchConferences(): Conference[] {
    if (!this.searchTitle) {
      return this.list;
    }
    return this.list.filter(conf => conf.title.toLowerCase().includes(this.searchTitle.toLowerCase()));
  }


}
