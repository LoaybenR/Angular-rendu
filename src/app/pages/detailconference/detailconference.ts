import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detailconference',
  imports: [],
  templateUrl: './detailconference.html',
  styleUrl: './detailconference.css',
})
export class Detailconference {
  conference: Conference | undefined;
  constructor(private conferenceService: ConferenceService , private route: ActivatedRoute) {   }
  ngOnInit() {console.log(this.route.snapshot.params['id']);
    let id = this.route.snapshot.params['id'];
    this.conference = this.conferenceService.list.find(conf => conf.id == id);
    console.log(this.conference);
  }

}
