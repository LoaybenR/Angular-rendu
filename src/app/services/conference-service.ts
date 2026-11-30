import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: Conference[]= [{
      id: 1,
        title: 'Conference Angular',
        description: 'web dev conference and workshop',
        date: '12-06-2026',
        nbrMax: 20,
        nbrReservation: 10,
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKEuEEJ2EjIT8LmBrAW7DX-1UZMNOHsHp6QoOsw_08Jg&s=10'
      },
      {
        id: 2,
        title: 'Conference react',
        description: 'web dev conference and workshop',
        date: '12-06-2026',
        nbrMax: 20,
        nbrReservation: 20,
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10'}
    ];

  
}
