import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CommentsService } from '../../services/comments.service';
import { Comment } from '../../models/comment.interface';

@Component({
  selector: 'app-comments',
  imports: [],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css',
})
export class CommentsComponent implements OnInit {

  postId = input.required<string>();

  private readonly commentsService = inject(CommentsService)

  allComments = signal<Comment[]>([]);

  ngOnInit(): void {
    this.getComments();
  }

  getComments(): void {
    this.commentsService.getAllComments(this.postId()).subscribe({

      next: (res) => {
        console.log(res.data.comments);
        this.allComments.set(res.data.comments);
      },
      error: (err) => {
        console.log(err);
      }

    });
  }


}
