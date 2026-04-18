const facebookService = require('../services/facebookService');

const pageController = {
    getPageInfo: async (req, res) => {
        try {
            const { pageId } = req.params;
            const data = await facebookService.getPageInfo(pageId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    getPagePosts: async (req, res) => {
        try {
            const { pageId } = req.params;
            const data = await facebookService.getPagePosts(pageId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    createPost: async (req, res) => {
        try {
            const { pageId } = req.params;
            const { message } = req.body;
            if (!message) {
                return res.status(400).json({ error: 'Message is required' });
            }
            const data = await facebookService.createPost(pageId, message);
            res.status(201).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    deletePost: async (req, res) => {
        try {
            const { postId } = req.params;
            const data = await facebookService.deletePost(postId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    getPostComments: async (req, res) => {
        try {
            const { postId } = req.params;
            const data = await facebookService.getPostComments(postId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    getPostLikes: async (req, res) => {
        try {
            const { postId } = req.params;
            const data = await facebookService.getPostLikes(postId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    },

    getPageInsights: async (req, res) => {
        try {
            const { pageId } = req.params;
            const data = await facebookService.getPageInsights(pageId);
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message || error });
        }
    }
};

module.exports = pageController;
