
const API_CONFIG = {
    BASE_URL: "https://api.example.com/v1",
    TIMEOUT: 10000,
    MAX_RETRIES: 3
};

class ApiError extends Error {
    constructor(message, status, data = null) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

class ApiClient {
    constructor(config) {
        this.config = config;
        this.token = null;
    }

    setToken(token) {
        this.token = token;
    }

    async request(endpoint, options = {}) {
        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            this.config.TIMEOUT
        );

        try {
            const response = await fetch(
                `${this.config.BASE_URL}${endpoint}`,
                {
                    ...options,
                    signal: controller.signal,
                    headers: {
                        "Content-Type": "application/json",
                        ...(this.token && {
                            Authorization: `Bearer ${this.token}`
                        }),
                        ...options.headers
                    }
                }
            );

            const data = await response.json().catch(() => null);

            if (!response.ok) {
                throw new ApiError(
                    data?.message || "Request failed",
                    response.status,
                    data
                );
            }

            return data;

        } catch (error) {
            if (error.name === "AbortError") {
                throw new Error("Request timed out");
            }

            throw error;

        } finally {
            clearTimeout(timeout);
        }
    }

    async get(endpoint) {
        return this.request(endpoint, {
            method: "GET"
        });
    }

    async post(endpoint, body) {
        return this.request(endpoint, {
            method: "POST",
            body: JSON.stringify(body)
        });
    }

    async put(endpoint, body) {
        return this.request(endpoint, {
            method: "PUT",
            body: JSON.stringify(body)
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, {
            method: "DELETE"
        });
    }
}

class PostService {
    constructor(api) {
        this.api = api;
    }

    validatePost(post) {
        if (!post.title || post.title.trim().length < 3) {
            throw new Error("Title must contain at least 3 characters");
        }

        if (!post.content || post.content.trim().length < 10) {
            throw new Error("Content must contain at least 10 characters");
        }

        return true;
    }

    async getAllPosts() {
        return await this.api.get("/posts");
    }

    async createPost(post) {
        this.validatePost(post);

        return await this.api.post("/posts", post);
    }

    async updatePost(id, post) {
        this.validatePost(post);

        return await this.api.put(`/posts/${id}`, post);
    }

    async deletePost(id) {
        if (!id) {
            throw new Error("Post ID is required");
        }

        return await this.api.delete(`/posts/${id}`);
    }
}

// Application initialization

async function main() {
    const api = new ApiClient(API_CONFIG);

    api.setToken("YOUR_AUTH_TOKEN");

    const postService = new PostService(api);

    try {
        const posts = await postService.getAllPosts();

        console.log("All Posts:", posts);

        const newPost = await postService.createPost({
            title: "Learning JavaScript",
            content: "Building production-level applications."
        });

        console.log("Created Post:", newPost);

    } catch (error) {
        console.error("Application Error:", error.message);

        if (error instanceof ApiError) {
            console.error("HTTP Status:", error.status);
        }
    }
}

main();
