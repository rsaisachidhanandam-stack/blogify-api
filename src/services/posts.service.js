const Post = require('../models/post.model');

class PostService {
  async createPost(data) {
    return await Post.create(data);
  }

  async getAllPosts() {
    return await Post.find().populate('author', 'username');
  }

  async getPostById(id) {
    return await Post.findById(id).populate('author', 'username');
  }

  async updatePost(id, data) {
    return await Post.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async deletePost(id) {
    return await Post.findByIdAndDelete(id);
  }
}

module.exports = new PostService();
