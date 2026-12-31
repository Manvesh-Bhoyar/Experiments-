
// // // const API_CONFIG = {
// // //     BASE_URL: "https://api.example.com/v1",
// // //     TIMEOUT: 10000,
// // //     MAX_RETRIES: 3
// // // };

// // // class ApiError extends Error {
// // //     constructor(message, status, data = null) {
// // //         super(message);
// // //         this.name = "ApiError";
// // //         this.status = status;
// // //         this.data = data;
// // //     }
// // // }

// // // class ApiClient {
// // //     constructor(config) {
// // //         this.config = config;
// // //         this.token = null;
// // //     }

// // //     setToken(token) {
// // //         this.token = token;
// // //     }

// // //     async request(endpoint, options = {}) {
// // //         const controller = new AbortController();

// // //         const timeout = setTimeout(
// // //             () => controller.abort(),
// // //             this.config.TIMEOUT
// // //         );

// // //         try {
// // //             const response = await fetch(
// // //                 `${this.config.BASE_URL}${endpoint}`,
// // //                 {
// // //                     ...options,
// // //                     signal: controller.signal,
// // //                     headers: {
// // //                         "Content-Type": "application/json",
// // //                         ...(this.token && {
// // //                             Authorization: `Bearer ${this.token}`
// // //                         }),
// // //                         ...options.headers
// // //                     }
// // //                 }
// // //             );

// // //             const data = await response.json().catch(() => null);

// // //             if (!response.ok) {
// // //                 throw new ApiError(
// // //                     data?.message || "Request failed",
// // //                     response.status,
// // //                     data
// // //                 );
// // //             }

// // //             return data;

// // //         } catch (error) {
// // //             if (error.name === "AbortError") {
// // //                 throw new Error("Request timed out");
// // //             }

// // //             throw error;

// // //         } finally {
// // //             clearTimeout(timeout);
// // //         }
// // //     }

// // //     async get(endpoint) {
// // //         return this.request(endpoint, {
// // //             method: "GET"
// // //         });
// // //     }

// // //     async post(endpoint, body) {
// // //         return this.request(endpoint, {
// // //             method: "POST",
// // //             body: JSON.stringify(body)
// // //         });
// // //     }

// // //     async put(endpoint, body) {
// // //         return this.request(endpoint, {
// // //             method: "PUT",
// // //             body: JSON.stringify(body)
// // //         });
// // //     }

// // //     async delete(endpoint) {
// // //         return this.request(endpoint, {
// // //             method: "DELETE"
// // //         });
// // //     }
// // // }

// // // class PostService {
// // //     constructor(api) {
// // //         this.api = api;
// // //     }

// // //     validatePost(post) {
// // //         if (!post.title || post.title.trim().length < 3) {
// // //             throw new Error("Title must contain at least 3 characters");
// // //         }

// // //         if (!post.content || post.content.trim().length < 10) {
// // //             throw new Error("Content must contain at least 10 characters");
// // //         }

// // //         return true;
// // //     }

// // //     async getAllPosts() {
// // //         return await this.api.get("/posts");
// // //     }

// // //     async createPost(post) {
// // //         this.validatePost(post);

// // //         return await this.api.post("/posts", post);
// // //     }

// // //     async updatePost(id, post) {
// // //         this.validatePost(post);

// // //         return await this.api.put(`/posts/${id}`, post);
// // //     }

// // //     async deletePost(id) {
// // //         if (!id) {
// // //             throw new Error("Post ID is required");
// // //         }

// // //         return await this.api.delete(`/posts/${id}`);
// // //     }
// // // }

// // // // Application initialization

// // // async function main() {
// // //     const api = new ApiClient(API_CONFIG);

// // //     api.setToken("YOUR_AUTH_TOKEN");

// // //     const postService = new PostService(api);

// // //     try {
// // //         const posts = await postService.getAllPosts();

// // //         console.log("All Posts:", posts);

// // //         const newPost = await postService.createPost({
// // //             title: "Learning JavaScript",
// // //             content: "Building production-level applications."
// // //         });

// // //         console.log("Created Post:", newPost);

// // //     } catch (error) {
// // //         // console.error("Application Error:", error.message);

// // //         if (error instanceof ApiError) {
// // //             console.error("HTTP Status:", error.status);
// // //         }
// // //     }
// // // }

// // // main();



// // class EventEmitter {
// //     constructor() {
// //         this.events = new Map();
// //     }

// //     on(event, listener) {
// //         if (!this.events.has(event)) {
// //             this.events.set(event, new Set());
// //         }

// //         this.events.get(event).add(listener);

// //         return () => this.off(event, listener);
// //     }

// //     off(event, listener) {
// //         this.events.get(event)?.delete(listener);
// //     }

// //     emit(event, data) {
// //         const listeners = this.events.get(event);

// //         if (!listeners) return;

// //         for (const listener of listeners) {
// //             try {
// //                 listener(data);
// //             } catch (error) {
// //                 console.error("Event listener failed:", error);
// //             }
// //         }
// //     }
// // }

// // class Notification {
// //     constructor({
// //         id,
// //         userId,
// //         type,
// //         message,
// //         priority = 1
// //     }) {
// //         this.id = id;
// //         this.userId = userId;
// //         this.type = type;
// //         this.message = message;
// //         this.priority = priority;
// //         this.read = false;
// //         this.createdAt = new Date();
// //     }

// //     markAsRead() {
// //         this.read = true;
// //     }
// // }

// // class NotificationManager {
// //     constructor() {
// //         this.notifications = new Map();
// //         this.queue = [];
// //         this.events = new EventEmitter();
// //         this.processing = false;
// //     }

// //     subscribe(event, callback) {
// //         return this.events.on(event, callback);
// //     }

// //     createNotification(data) {
// //         if (!data.userId || !data.message) {
// //             throw new Error("Invalid notification data");
// //         }

// //         const id = crypto.randomUUID();

// //         const notification = new Notification({
// //             ...data,
// //             id
// //         });

// //         this.queue.push(notification);

// //         this.queue.sort(
// //             (a, b) => b.priority - a.priority
// //         );

// //         this.events.emit("notification:queued", notification);

// //         return notification;
// //     }

// //     async processQueue() {
// //         if (this.processing) return;

// //         this.processing = true;

// //         try {
// //             while (this.queue.length > 0) {
// //                 const notification = this.queue.shift();

// //                 await this.deliver(notification);
// //             }
// //         } finally {
// //             this.processing = false;
// //         }
// //     }

// //     async deliver(notification) {
// //         try {
// //             // Simulate asynchronous delivery
// //             await new Promise(resolve =>
// //                 setTimeout(resolve, 500)
// //             );

// //             const userNotifications =
// //                 this.notifications.get(notification.userId) || [];

// //             userNotifications.push(notification);

// //             this.notifications.set(
// //                 notification.userId,
// //                 userNotifications
// //             );

// //             this.events.emit(
// //                 "notification:delivered",
// //                 notification
// //             );

// //         } catch (error) {
// //             this.events.emit("notification:failed", {
// //                 notification,
// //                 error
// //             });
// //         }
// //     }

// //     getNotifications(userId) {
// //         return this.notifications.get(userId) || [];
// //     }

// //     markAsRead(userId, notificationId) {
// //         const notifications = this.getNotifications(userId);

// //         const notification = notifications.find(
// //             item => item.id === notificationId
// //         );

// //         if (!notification) {
// //             throw new Error("Notification not found");
// //         }

// //         notification.markAsRead();

// //         this.events.emit("notification:read", notification);
// //     }

// //     getUnreadCount(userId) {
// //         return this.getNotifications(userId)
// //             .filter(notification => !notification.read)
// //             .length;
// //     }
// // }

// // // Application

// // const notificationManager = new NotificationManager();

// // // Listen for notification events

// // notificationManager.subscribe(
// //     "notification:delivered",
// //     notification => {
// //         console.log("New notification:", notification.message);
// //     }
// // );

// // notificationManager.subscribe(
// //     "notification:read",
// //     notification => {
// //         console.log("Notification read:", notification.id);
// //     }
// // );

// // // Create notifications

// // const first = notificationManager.createNotification({
// //     userId: "user_101",
// //     type: "like",
// //     message: "Someone liked your post!",
// //     priority: 2
// // });

// // notificationManager.createNotification({
// //     userId: "user_101",
// //     type: "comment",
// //     message: "Someone commented on your post!",
// //     priority: 3
// // });

// // // Process queue

// // async function startApplication() {
// //     await notificationManager.processQueue();

// //     console.log(
// //         "Unread notifications:",
// //         notificationManager.getUnreadCount("user_101")
// //     );

// //     notificationManager.markAsRead(
// //         "user_101",
// //         first.id
// //     );

// //     console.log(
// //         "Updated unread count:",
// //         notificationManager.getUnreadCount("user_101")
// //     );
// // }

// // startApplication();



// class Product {
//     constructor(id, name, price, stock) {
//         this.id = id;
//         this.name = name;
//         this.price = price;
//         this.stock = stock;
//     }

//     reduceStock(quantity) {
//         if (quantity > this.stock) {
//             throw new Error("Insufficient stock");
//         }

//         this.stock -= quantity;
//     }

//     increaseStock(quantity) {
//         this.stock += quantity;
//     }
// }

// class Inventory {
//     constructor() {
//         this.products = new Map();
//     }

//     addProduct(product) {
//         this.products.set(product.id, product);
//     }

//     getProduct(id) {
//         const product = this.products.get(id);

//         if (!product) {
//             throw new Error("Product not found");
//         }

//         return product;
//     }
// }

// class ShoppingCart {
//     constructor() {
//         this.items = new Map();
//     }

//     addItem(product, quantity = 1) {
//         if (quantity <= 0) {
//             throw new Error("Invalid quantity");
//         }

//         const existing = this.items.get(product.id);
//         const newQuantity = (existing?.quantity || 0) + quantity;

//         if (newQuantity > product.stock) {
//             throw new Error("Not enough stock");
//         }

//         this.items.set(product.id, {
//             product,
//             quantity: newQuantity
//         });
//     }

//     removeItem(productId) {
//         this.items.delete(productId);
//     }

//     updateQuantity(productId, quantity) {
//         const item = this.items.get(productId);

//         if (!item) {
//             throw new Error("Item not found");
//         }

//         if (quantity <= 0 || quantity > item.product.stock) {
//             throw new Error("Invalid quantity");
//         }

//         item.quantity = quantity;
//     }

//     getSubtotal() {
//         return [...this.items.values()].reduce(
//             (total, item) =>
//                 total + item.product.price * item.quantity,
//             0
//         );
//     }

//     getItems() {
//         return [...this.items.values()];
//     }

//     clear() {
//         this.items.clear();
//     }
// }

// class DiscountEngine {
//     calculateDiscount(subtotal, coupon) {
//         if (!coupon) return 0;

//         if (coupon.type === "percentage") {
//             return subtotal * coupon.value / 100;
//         }

//         if (coupon.type === "fixed") {
//             return Math.min(coupon.value, subtotal);
//         }

//         throw new Error("Invalid coupon type");
//     }
// }

// class Order {
//     constructor(id, userId, items, total) {
//         this.id = id;
//         this.userId = userId;
//         this.items = items;
//         this.total = total;
//         this.status = "pending";
//         this.createdAt = new Date();
//     }

//     updateStatus(status) {
//         const allowed = [
//             "pending",
//             "confirmed",
//             "shipped",
//             "delivered",
//             "cancelled"
//         ];

//         if (!allowed.includes(status)) {
//             throw new Error("Invalid order status");
//         }

//         this.status = status;
//     }
// }

// class OrderManager {
//     constructor(inventory) {
//         this.inventory = inventory;
//         this.orders = new Map();
//         this.discountEngine = new DiscountEngine();
//     }

//     async checkout(userId, cart, coupon = null) {
//         const items = cart.getItems();

//         if (items.length === 0) {
//             throw new Error("Cart is empty");
//         }

//         const subtotal = cart.getSubtotal();

//         const discount =
//             this.discountEngine.calculateDiscount(
//                 subtotal,
//                 coupon
//             );

//         const total = Math.max(0, subtotal - discount);

//         // Validate inventory before changing stock
//         for (const item of items) {
//             const product = this.inventory.getProduct(
//                 item.product.id
//             );

//             if (product.stock < item.quantity) {
//                 throw new Error(
//                     `Insufficient stock for ${product.name}`
//                 );
//             }
//         }

//         // Reserve inventory
//         const reserved = [];

//         try {
//             for (const item of items) {
//                 const product = this.inventory.getProduct(
//                     item.product.id
//                 );

//                 product.reduceStock(item.quantity);
//                 reserved.push({
//                     product,
//                     quantity: item.quantity
//                 });
//             }

//             const order = new Order(
//                 crypto.randomUUID(),
//                 userId,
//                 items.map(item => ({
//                     productId: item.product.id,
//                     name: item.product.name,
//                     price: item.product.price,
//                     quantity: item.quantity
//                 })),
//                 total
//             );

//             order.updateStatus("confirmed");

//             this.orders.set(order.id, order);

//             cart.clear();

//             return order;

//         } catch (error) {
//             // Restore stock if checkout fails
//             for (const item of reserved) {
//                 item.product.increaseStock(item.quantity);
//             }

//             throw error;
//         }
//     }

//     getOrder(orderId) {
//         return this.orders.get(orderId) || null;
//     }
// }

// // Application initialization

// async function main() {
//     const inventory = new Inventory();

//     inventory.addProduct(
//         new Product("P101", "Laptop", 75000, 10)
//     );

//     inventory.addProduct(
//         new Product("P102", "Keyboard", 2500, 20)
//     );

//     inventory.addProduct(
//         new Product("P103", "Mouse", 1200, 30)
//     );

//     const cart = new ShoppingCart();

//     cart.addItem(inventory.getProduct("P101"), 1);
//     cart.addItem(inventory.getProduct("P102"), 2);
//     cart.addItem(inventory.getProduct("P103"), 1);

//     console.log("Cart subtotal:", cart.getSubtotal());

//     const orderManager = new OrderManager(inventory);

//     const order = await orderManager.checkout(
//         "USER101",
//         cart,
//         {
//             type: "percentage",
//             value: 10
//         }
//     );

//     console.log("Order created:", order);
//     console.log("Order status:", order.status);
// }

// main().catch(console.error);



