import { CommentsComponent } from './components/comments/comments.component';
import { single, Subscription } from 'rxjs';
import { Component, inject, OnInit, signal } from '@angular/core';
import { PostsService } from './services/posts.service';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule, CommentsComponent, RouterLink],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent implements OnInit {

  angleDown : boolean = false;

  private readonly postsService = inject(PostsService);
  allPosts = signal<facePost[]>([]);

  userId = signal('');

  // accountName: string('');
  accountName = signal('');
  accountImg = signal('');

  ngOnInit(): void {
    this.getPostsData();

    this.userId.set(JSON.parse(localStorage.getItem('socialUser')!)._id);

    this.accountName = signal(JSON.parse(localStorage.getItem('socialUser') || '{}').username);
    this.accountImg = signal(JSON.parse(localStorage.getItem('socialUser') || '{}').photo);
    // const savedUser = localStorage.getItem('socialUser');
    // if (savedUser) {
    //   const userObj = JSON.parse(savedUser);
    //   // console.log(userObj);
    //   this.accountName = userObj.username;
    // }

  }

  getPostsData(): void {
    this.postsService.GetPosts().subscribe({
      next:(res) =>{
        console.log(res.data.posts);

        this.allPosts.set(res.data.posts);
      },
      error:(err) =>{
        console.log(err);
      }
    })
  }


  file = signal<File|null>(null);
  imgSrc = signal("");

  changeFile(e:Event):void {

    let input =   e.target as HTMLInputElement;

    if (input.files) {
      // console.log(input.files[0]);
      
      this.file.set(input.files[0]);

    this.imgSrc.set(URL.createObjectURL(input.files[0]));
    }

  }

  content = new FormControl('', Validators.required);
  privacy = new FormControl('public');

  submitForm(e:SubmitEvent, myElement:HTMLFormElement): void {

    e.preventDefault();

    // console.log(this.content.value,
    // this.privacy.value,
    // this.file());
    
    
    let formData = new FormData();

    if (this.content.value) {
      formData.append('body', this.content.value);
    }

    if (this.privacy.value) {
      formData.append('privacy', this.privacy.value);
    }

    if (this.file()) {
      formData.append('image', this.file()!);
    }

    this.postsService.creatPost(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.getPostsData();
      },

      error: (err) => {
        console.log(err);
      },

      complete: () => {

        myElement.reset();

        this.imgSrc.set('');

      }
    });

  }


  postdelete(id:string): void {

    this.postsService.deletePosts(id).subscribe({
      next: (res) => {
        // console.log(res);

        if (res.success) {
          this.getPostsData();
        }
      }
    })

  }

}

