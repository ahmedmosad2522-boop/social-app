import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SideLeftComponent } from './components/side-left/side-left.component';
import { SideRightComponent } from './components/side-right/side-right.component';
import { PostsComponent } from './components/posts/posts.component';


@Component({
  selector: 'app-timeline',
  imports: [RouterLink, RouterLinkActive, SideLeftComponent, SideRightComponent, PostsComponent],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css',
})
export class TimelineComponent {

  // angleDown : boolean = false;

  // suggestedFriends = [
  //   {
  //     name : 'Ahmed Abd Al-...',
  //     handle : 'ahmedmutti',
  //     image : '/image/images (2).jpg' ,
  //     followers : '400 followers'
  //   },
  //   {
  //     name : 'Alaa Ashraf',
  //     handle : 'alaaashraf',
  //     image : 'image/images (5).webp' ,
  //     followers : '328 followers'
  //   },
  //   {
  //     name : 'menna',
  //     handle : 'gbngssssb',
  //     image : '/image/images (3).jpg' ,
  //     followers : '208 followers'
  //   },
  //   {
  //     name : 'MrMo',
  //     handle : 'mrmo',
  //     image : 'image/images (1).jpg' ,
  //     followers : '255followers'
  //   },
  //   {
  //     name : 'abdalla diaa.',
  //     handle : '@abdalla_diaa',
  //     image : '/image/images (4).jpg' ,
  //     followers : '201 followers'
  //   }
  // ]

}
