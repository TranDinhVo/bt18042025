const axios = require('axios');
require('dotenv').config();

const FB_GRAPH_URL = process.env.FB_GRAPH_URL || 'https://graph.facebook.com/v20.0';
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;

const facebookService = {
    getPageInfo: async (pageId) => {
        try {
            const response = await axios.get(`${FB_GRAPH_URL}/${pageId}`, {
                params: {
                    access_token: PAGE_ACCESS_TOKEN,
                    fields: 'id,name,about,fan_count,category'
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    getPagePosts: async (pageId) => {
        try {
            const response = await axios.get(`${FB_GRAPH_URL}/${pageId}/posts`, {
                params: {
                    access_token: PAGE_ACCESS_TOKEN,
                    fields: 'id,message,created_time,full_picture'
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    createPost: async (pageId, message) => {
        try {
            const response = await axios.post(`${FB_GRAPH_URL}/${pageId}/feed`, null, {
                params: {
                    message: message,
                    access_token: PAGE_ACCESS_TOKEN
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    deletePost: async (postId) => {
        try {
            const response = await axios.delete(`${FB_GRAPH_URL}/${postId}`, {
                params: {
                    access_token: PAGE_ACCESS_TOKEN
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    getPostComments: async (postId) => {
        try {
            const response = await axios.get(`${FB_GRAPH_URL}/${postId}/comments`, {
                params: {
                    access_token: PAGE_ACCESS_TOKEN,
                    fields: 'id,message,from,created_time'
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    getPostLikes: async (postId) => {
        try {
            const response = await axios.get(`${FB_GRAPH_URL}/${postId}/likes`, {
                params: {
                    access_token: PAGE_ACCESS_TOKEN,
                    summary: true
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    },

    getPageInsights: async (pageId) => {
        try {
            // Common default metrics
            const metrics = 'page_post_engagements,page_impressions,page_fan_adds';
            const response = await axios.get(`${FB_GRAPH_URL}/${pageId}/insights`, {
                params: {
                    metric: metrics,
                    access_token: PAGE_ACCESS_TOKEN
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error;
        }
    }
};

module.exports = facebookService;
