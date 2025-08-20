import { Application } from 'express';
import { PostController } from '../controllers/postController';

const postController = new PostController();

export function setPostRoutes(app: Application) {
    app.post('/posts', postController.createPost.bind(postController));
    app.get('/posts/:id', postController.getPost.bind(postController));
    app.put('/posts/:id', postController.updatePost.bind(postController));
    app.delete('/posts/:id', postController.deletePost.bind(postController));
    app.post('/posts/:id/comments', postController.addComment.bind(postController));
}