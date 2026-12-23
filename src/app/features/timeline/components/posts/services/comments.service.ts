import { environment } from './../../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class CommentsService {

  private readonly httpClient  = inject(HttpClient);

  //   headers = {
  //   headers : {
  //     AUTHORIZATION : `Bearer ${localStorage.getItem('socialToken')}`,
  //   },
  // }

  getAllComments(postId:string, limit:number = 10):Observable<any> {

    return this.httpClient.get(environment.baseUrl + `posts/${postId}/comments?page=1&limit=${limit}`
    );

  }


}
