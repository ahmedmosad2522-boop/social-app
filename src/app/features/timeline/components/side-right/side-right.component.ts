import { Component } from '@angular/core';

@Component({
  selector: 'app-side-right',
  imports: [],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent {
  
  suggestedFriends = [
    {
      name : 'Ahmed Abd Al-...',
      handle : 'ahmedmutti',
      image : '/image/images (2).jpg' ,
      followers : '400 followers'
    },
    {
      name : 'Alaa Ashraf',
      handle : 'alaaashraf',
      image : 'image/images (5).webp' ,
      followers : '328 followers'
    },
    {
      name : 'menna',
      handle : 'gbngssssb',
      image : '/image/images (3).jpg' ,
      followers : '208 followers'
    },
    {
      name : 'MrMo',
      handle : 'mrmo',
      image : 'image/images (1).jpg' ,
      followers : '255followers'
    },
    {
      name : 'abdalla diaa.',
      handle : '@abdalla_diaa',
      image : '/image/images (4).jpg' ,
      followers : '201 followers'
    }
  ]


}
