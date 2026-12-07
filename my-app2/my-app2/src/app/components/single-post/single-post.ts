import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {PostService} from "../../services/post-service";
import {ActivatedRoute} from "@angular/router";
import {Post, Comment} from "../../model";
import { FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
import { EMPTY, catchError, forkJoin, map, switchMap } from 'rxjs';

@Component({
  selector: 'app-single-post',
  templateUrl: './single-post.html',
  styleUrl: './single-post.css',
  imports: [ReactiveFormsModule]
})
export class SinglePost {

  private route = inject(ActivatedRoute);
  private postService = inject(PostService);
  private formBuilder = inject(FormBuilder);

  post = signal<Post>({
    id: 0,
    userId: 0,
    title: '',
    body: ''
  });

  comments = signal<Comment[]>([]);

  // poruka o gresci za prikaz u sablonu; prazan string znaci da greske nema
  error = signal('');

  // nonNullable: reset() vraca polja na '' umesto na null, pa su vrednosti tipa string
  commentForm = this.formBuilder.nonNullable.group({
    // Odgovarajuce HTML elemente cemo povezati atributom formControlName="..."
    // ['default value', [validators]
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    body: ['', [Validators.required, Validators.minLength(4)]],
  });

  constructor() {
    // svaki put kad se promeni :id u ruti, ucitavamo post i njegove komentare
    this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),
      switchMap(id => this.loadPost(id)),
      // prekida subscribe kad se komponenta unisti (npr. odes na drugu stranicu), da ne bi ostala da visi u memoriji
      takeUntilDestroyed()
    ).subscribe(({ post, comments }) => {
      this.error.set('');
      this.post.set(post);
      this.comments.set(comments);
    });
  }

  // oba zahteva idu paralelno; forkJoin ceka da stignu oba odgovora i vraca ih zajedno
  private loadPost(id: number) {
    return forkJoin({
      post: this.postService.findPost(id),
      comments: this.postService.getComments(id),
    })
      .pipe(
        // greska gasi samo ovo jedno ucitavanje, a ne ceo lanac, pa sledeca promena :id i dalje radi
        catchError(() => {
          this.error.set('Post nije moguce ucitati.');
          return EMPTY;
        })
      );
  }

  addComment() {
    const { name, email, body } = this.commentForm.getRawValue();
    this.postService.addComment(this.post().id, name, email, body).subscribe(comment => {
      this.commentForm.reset();
      this.comments.update(comments => [...comments, comment]);
    });
  }
}
