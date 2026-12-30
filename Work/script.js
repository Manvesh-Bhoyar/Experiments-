
// const API_CONFIG = {
//     BASE_URL: "https://api.example.com/v1",
//     TIMEOUT: 10000,
//     MAX_RETRIES: 3
// };

// class ApiError extends Error {
//     constructor(message, status, data = null) {
//         super(message);
//         this.name = "ApiError";
//         this.status = status;
//         this.data = data;
//     }
// }

// class ApiClient {
//     constructor(config) {
//         this.config = config;
//         this.token = null;
//     }

//     setToken(token) {
//         this.token = token;
//     }

//     async request(endpoint, options = {}) {
//         const controller = new AbortController();

//         const timeout = setTimeout(
//             () => controller.abort(),
//             this.config.TIMEOUT
//         );

//         try {
//             const response = await fetch(
//                 `${this.config.BASE_URL}${endpoint}`,
//                 {
//                     ...options,
//                     signal: controller.signal,
//                     headers: {
//                         "Content-Type": "application/json",
//                         ...(this.token && {
//                             Authorization: `Bearer ${this.token}`
//                         }),
//                         ...options.headers
//                     }
//                 }
//             );

//             const data = await response.json().catch(() => null);

//             if (!response.ok) {
//                 throw new ApiError(
//                     data?.message || "Request failed",
//                     response.status,
//                     data
//                 );
//             }

//             return data;

//         } catch (error) {
//             if (error.name === "AbortError") {
//                 throw new Error("Request timed out");
//             }

//             throw error;

//         } finally {
//             clearTimeout(timeout);
//         }
//     }

//     async get(endpoint) {
//         return this.request(endpoint, {
//             method: "GET"
//         });
//     }

//     async post(endpoint, body) {
//         return this.request(endpoint, {
//             method: "POST",
//             body: JSON.stringify(body)
//         });
//     }

//     async put(endpoint, body) {
//         return this.request(endpoint, {
//             method: "PUT",
//             body: JSON.stringify(body)
//         });
//     }

//     async delete(endpoint) {
//         return this.request(endpoint, {
//             method: "DELETE"
//         });
//     }
// }

// class PostService {
//     constructor(api) {
//         this.api = api;
//     }

//     validatePost(post) {
//         if (!post.title || post.title.trim().length < 3) {
//             throw new Error("Title must contain at least 3 characters");
//         }

//         if (!post.content || post.content.trim().length < 10) {
//             throw new Error("Content must contain at least 10 characters");
//         }

//         return true;
//     }

//     async getAllPosts() {
//         return await this.api.get("/posts");
//     }

//     async createPost(post) {
//         this.validatePost(post);

//         return await this.api.post("/posts", post);
//     }

//     async updatePost(id, post) {
//         this.validatePost(post);

//         return await this.api.put(`/posts/${id}`, post);
//     }

//     async deletePost(id) {
//         if (!id) {
//             throw new Error("Post ID is required");
//         }

//         return await this.api.delete(`/posts/${id}`);
//     }
// }

// // Application initialization

// async function main() {
//     const api = new ApiClient(API_CONFIG);

//     api.setToken("YOUR_AUTH_TOKEN");

//     const postService = new PostService(api);

//     try {
//         const posts = await postService.getAllPosts();

//         console.log("All Posts:", posts);

//         const newPost = await postService.createPost({
//             title: "Learning JavaScript",
//             content: "Building production-level applications."
//         });

//         console.log("Created Post:", newPost);

//     } catch (error) {
//         // console.error("Application Error:", error.message);

//         if (error instanceof ApiError) {
//             console.error("HTTP Status:", error.status);
//         }
//     }
// }

// main();



class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    on(event, listener) {
        if (!this.events.has(event)) {
            this.events.set(event, new Set());
        }

        this.events.get(event).add(listener);

        return () => this.off(event, listener);
    }

    off(event, listener) {
        this.events.get(event)?.delete(listener);
    }

    emit(event, data) {
        const listeners = this.events.get(event);

        if (!listeners) return;

        for (const listener of listeners) {
            try {
                listener(data);
            } catch (error) {
                console.error("Event listener failed:", error);
            }
        }
    }
}

class Notification {
    constructor({
        id,
        userId,
        type,
        message,
        priority = 1
    }) {
        this.id = id;
        this.userId = userId;
        this.type = type;
        this.message = message;
        this.priority = priority;
        this.read = false;
        this.createdAt = new Date();
    }

    markAsRead() {
        this.read = true;
    }
}

class NotificationManager {
    constructor() {
        this.notifications = new Map();
        this.queue = [];
        this.events = new EventEmitter();
        this.processing = false;
    }

    subscribe(event, callback) {
        return this.events.on(event, callback);
    }

    createNotification(data) {
        if (!data.userId || !data.message) {
            throw new Error("Invalid notification data");
        }

        const id = crypto.randomUUID();

        const notification = new Notification({
            ...data,
            id
        });

        this.queue.push(notification);

        this.queue.sort(
            (a, b) => b.priority - a.priority
        );

        this.events.emit("notification:queued", notification);

        return notification;
    }

    async processQueue() {
        if (this.processing) return;

        this.processing = true;

        try {
            while (this.queue.length > 0) {
                const notification = this.queue.shift();

                await this.deliver(notification);
            }
        } finally {
            this.processing = false;
        }
    }

    async deliver(notification) {
        try {
            // Simulate asynchronous delivery
            await new Promise(resolve =>
                setTimeout(resolve, 500)
            );

            const userNotifications =
                this.notifications.get(notification.userId) || [];

            userNotifications.push(notification);

            this.notifications.set(
                notification.userId,
                userNotifications
            );

            this.events.emit(
                "notification:delivered",
                notification
            );

        } catch (error) {
            this.events.emit("notification:failed", {
                notification,
                error
            });
        }
    }

    getNotifications(userId) {
        return this.notifications.get(userId) || [];
    }

    markAsRead(userId, notificationId) {
        const notifications = this.getNotifications(userId);

        const notification = notifications.find(
            item => item.id === notificationId
        );

        if (!notification) {
            throw new Error("Notification not found");
        }

        notification.markAsRead();

        this.events.emit("notification:read", notification);
    }

    getUnreadCount(userId) {
        return this.getNotifications(userId)
            .filter(notification => !notification.read)
            .length;
    }
}

// Application

const notificationManager = new NotificationManager();

// Listen for notification events

notificationManager.subscribe(
    "notification:delivered",
    notification => {
        console.log("New notification:", notification.message);
    }
);

notificationManager.subscribe(
    "notification:read",
    notification => {
        console.log("Notification read:", notification.id);
    }
);

// Create notifications

const first = notificationManager.createNotification({
    userId: "user_101",
    type: "like",
    message: "Someone liked your post!",
    priority: 2
});

notificationManager.createNotification({
    userId: "user_101",
    type: "comment",
    message: "Someone commented on your post!",
    priority: 3
});

// Process queue

async function startApplication() {
    await notificationManager.processQueue();

    console.log(
        "Unread notifications:",
        notificationManager.getUnreadCount("user_101")
    );

    notificationManager.markAsRead(
        "user_101",
        first.id
    );

    console.log(
        "Updated unread count:",
        notificationManager.getUnreadCount("user_101")
    );
}

startApplication();
