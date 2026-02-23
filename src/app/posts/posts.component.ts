import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent {

  posts = [
    { id: 1, title: 'First Post', description: 'This is my first blog post!' },
    { id: 2, title: 'Second Post', description: 'Learning Angular is fun!' }
  ];

  deletePost(id: number) {
    this.posts = this.posts.filter(post => post.id !== id);
  }

}