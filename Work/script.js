// Creva - Learning Platform

const videos = [
    {
        id: 1,
        title: "Learn JavaScript",
        creator: "Rahul",
        category: "Programming",
        likes: 120
    },
    {
        id: 2,
        title: "Learn Photography",
        creator: "Amit",
        category: "Creativity",
        likes: 250
    },
    {
        id: 3,
        title: "Learn Guitar",
        creator: "Rohan",
        category: "Music",
        likes: 180
    }
];

// Display all videos
function showVideos() {
    console.log("Welcome to Creva!");

    videos.forEach(function(video) {
        console.log("------------------");
        console.log("Title:", video.title);
        console.log("Creator:", video.creator);
        console.log("Category:", video.category);
        console.log("Likes:", video.likes);
    });
}

// Search video
function searchVideo(title) {
    const result = videos.find(function(video) {
        return video.title.toLowerCase().includes(title.toLowerCase());
    });

    if (result) {
        console.log("Video Found:", result.title);
        console.log("Creator:", result.creator);
    } else {
        console.log("Video not found!");
    }
}

// Like a video
function likeVideo(id) {
    const video = videos.find(function(video) {
        return video.id === id;
    });

    if (video) {
        video.likes++;
        console.log("Video liked!");
        console.log("Total Likes:", video.likes);
    } else {
        console.log("Invalid video ID!");
    }
}

// Filter videos by category
function filterCategory(category) {
    const filteredVideos = videos.filter(function(video) {
        return video.category.toLowerCase() === category.toLowerCase();
    });

    console.log("Category:", category);

    filteredVideos.forEach(function(video) {
        console.log(video.title);
    });
}

// Run functions
showVideos();

searchVideo("JavaScript");

likeVideo(1);

filterCategory("Music");