import { Component, OnInit, inject, signal } from '@angular/core';
import {Post} from "../../model";
import {PostService} from "../../services/post-service";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
  imports: [RouterLink]
})
export class PostList implements OnInit {

  private postService = inject(PostService);

  posts = signal<Post[]>([]);

  ngOnInit(): void {
    this.postService.getPosts().subscribe((posts) => {
      this.posts.set(posts);
    })
  }

}
