import { environment } from './../../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  
  private readonly httpClient  = inject(HttpClient);

  // headers = {
  //   headers : {
  //     AUTHORIZATION : `Bearer ${localStorage.getItem('socialToken')}`,
  //   },
  // }

  GetPosts() :Observable<any> {
    return this.httpClient.get(environment.baseUrl + `posts` );
  }

  GetSinglPosts(postId:string) :Observable<any> {
    return this.httpClient.get(environment.baseUrl + `posts/${postId}` );
  }

  deletePosts(postId:string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `posts/${postId}`);
  }

  creatPost(data:object) :Observable<any> {
    return this.httpClient.post(environment.baseUrl + `posts`, data  );
  }

}
