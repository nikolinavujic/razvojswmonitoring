import { Injectable, inject } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import {Observable} from "rxjs";
import {environment} from "../../environments/environment";
import {Post, Comment} from "../model";

// @Injectable: klasa moze da se ubaci preko inject()
// providedIn: 'root': Angular pravi jednu instancu za celu aplikaciju (singleton)
@Injectable({
  providedIn: 'root'
})
export class PostService {

  private readonly apiUrl = environment.postApi

  private httpClient = inject(HttpClient);

  getPosts(): Observable<Post[]> {
    return this.httpClient.get<Post[]>(`${this.apiUrl}/posts`);
  }

  findPost(id: number): Observable<Post> {
    return this.httpClient.get<Post>(`${this.apiUrl}/posts/${id}`)
  }

  getComments(postId: number): Observable<Comment[]> {
    return this.httpClient.get<Comment[]>(`${this.apiUrl}/posts/${postId}/comments`);
  }

  addComment(postId: number, name: string, email: string, body: string): Observable<Comment> {
    return this.httpClient.post<Comment>(`${this.apiUrl}/posts/${postId}/comments`, {
      postId: postId,
      name: name,
      email: email,
      body: body
    })
  }
}
