const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Post:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: The message content of the post
 *           example: "Hello from my API!"
 */

/**
 * @swagger
 * /api/page/{pageId}:
 *   get:
 *     summary: Get Page Information
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *           default: "61568936967632"
 *     responses:
 *       200:
 *         description: Page info retrieved successfully
 */
router.get('/:pageId', pageController.getPageInfo);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   get:
 *     summary: Get Page Posts
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *           default: "61568936967632"
 *     responses:
 *       200:
 *         description: List of posts retrieved successfully
 */
router.get('/:pageId/posts', pageController.getPagePosts);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   post:
 *     summary: Create a new post on the Page
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *           default: "61568936967632"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Post'
 *     responses:
 *       201:
 *         description: Post created successfully
 */
router.post('/:pageId/posts', pageController.createPost);

/**
 * @swagger
 * /api/page/post/{postId}:
 *   delete:
 *     summary: Delete a Page post
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *           placeholder: "Enter Post ID here"
 *     responses:
 *       200:
 *         description: Post deleted successfully
 */
router.delete('/post/:postId', pageController.deletePost);

/**
 * @swagger
 * /api/page/{pageId}/insights:
 *   get:
 *     summary: Get Page Insights (Engagements, Impressions)
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *           default: "61568936967632"
 *     responses:
 *       200:
 *         description: Insights retrieved successfully
 */
router.get('/:pageId/insights', pageController.getPageInsights);

/**
 * @swagger
 * /api/page/post/{postId}/comments:
 *   get:
 *     summary: Get comments for a specific post
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 */
router.get('/post/:postId/comments', pageController.getPostComments);

/**
 * @swagger
 * /api/page/post/{postId}/likes:
 *   get:
 *     summary: Get likes for a specific post
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Likes retrieved successfully
 */
router.get('/post/:postId/likes', pageController.getPostLikes);

module.exports = router;
