import {Routes} from '@angular/router';
import {Home} from "./components/home/home";
import {PostList} from "./components/post-list/post-list";
import {SinglePost} from "./components/single-post/single-post";
import {Configuration} from "./components/configuration/configuration";
import {authGuard, authDeactivateGuard} from "./auth-guard";

export const routes: Routes = [
  {
    path: "",
    component: Home,
    canActivate: [authGuard],
    canDeactivate: [authDeactivateGuard]
  },
  {
    path: "configuration",
    component: Configuration
  },
  {
    path: "posts",
    component: PostList,
  },
  {
    path: "posts/:id",
    component: SinglePost,
  },
];
