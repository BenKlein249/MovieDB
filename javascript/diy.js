const fakePosts = [
    {
        id: "p1",
        user: {name: "Alice", username: "alice_w", avatar: "https://example.com/avatar1.jpg"},
        content: "Morning coffee ☕ + a book = best start to the day!",
        likes: 120,
        shares: 15,
        image: "https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg"
    },
    {
        id: "p2",
        user: {name: "Jordan", username: "jordan_dev", avatar: "https://example.com/avatar2.jpg"},
        content: "Spent the whole night debugging… turns out it was a missing semicolon 😅",
        likes: 89,
        shares: 3,
        image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
    },
    {
        id: "p3",
        user: {name: "Lina", username: "travelwithlina", avatar: "https://example.com/avatar3.jpg"},
        content: "Sunset over Santorini 😍 Can’t believe I finally made it here.",
        likes: 450,
        shares: 60,
        image: "https://images.pexels.com/photos/34011241/pexels-photo-34011241.jpeg"
    },
    {
        id: "p4",
        user: {name: "Mike", username: "mike_fit", avatar: "https://example.com/avatar4.jpg"},
        content: "Day 30 of the fitness challenge complete 💪 Feeling stronger every day.",
        likes: 200,
        shares: 12,
        image: "https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg"
    },
    {
        id: "p5",
        user: {name: "Sophie", username: "sophie_cooks", avatar: "https://example.com/avatar5.jpg"},
        content: "Tried making homemade sushi 🍣 — messy but delicious!",
        likes: 310,
        shares: 25,
        image: "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg"
    },
    {
        id: "p6",
        user: {name: "Leo", username: "leo_music", avatar: "https://example.com/avatar6.jpg"},
        content: "Just dropped a new guitar cover 🎸🔥 Hope you enjoy!",
        likes: 175,
        shares: 22,
        image: "https://images.pexels.com/photos/811838/pexels-photo-811838.jpeg"
    },
    {
        id: "p7",
        user: {name: "Nina", username: "nina_reads", avatar: "https://example.com/avatar7.jpg"},
        content: "Finally finished that 700-page fantasy novel 📚 What a ride!",
        likes: 92,
        shares: 8,
        image: "https://images.pexels.com/photos/612997/pexels-photo-612997.jpeg"
    },
    {
        id: "p8",
        user: {name: "Oscar", username: "oscar_travels", avatar: "https://example.com/avatar8.jpg"},
        content: "Early morning hike in Yosemite 🌲🌄 Totally worth the 4am alarm.",
        likes: 265,
        shares: 34,
        image: "https://images.pexels.com/photos/2387866/pexels-photo-2387866.jpeg"
    },
    {
        id: "p9",
        user: {name: "Priya", username: "priyaskitchen", avatar: "https://example.com/avatar9.jpg"},
        content: "Experimented with homemade sourdough bread 🍞 Turned out better than expected!",
        likes: 143,
        shares: 17,
        image: "https://images.pexels.com/photos/600620/pexels-photo-600620.jpeg"
    },
    {
        id: "p10",
        user: {name: "Tom", username: "tomtech", avatar: "https://example.com/avatar10.jpg"},
        content: "Pro tip: Ctrl/Cmd+Shift+T reopens the last closed browser tab. Lifesaver! 🚀",
        likes: 510,
        shares: 90,
        image: "https://images.pexels.com/photos/38547/office-freelancer-computer-business-38547.jpeg"
    }
];

// Start your code below. Only submit the following parts you have added in this JS file.
$('#container').empty();
function get_social_media(post) {
    return `
    <div class="card block" style="width: 500px;">
        <!-- User and content -->
        <div class="p-2">
            <h6>${post.user.name}</h6>
            <small>@${post.user.username}</small>
            <p>${post.content}</p>
        </div>

        <!-- Image -->
        <img src= ${post.image} class="card-img-bottom"/>
        
        <!-- Likes & Shares -->
        <div class="card-body d-flex justify-content-between">
            <div>
                <span>❤️ ${post.likes} Likes</span>
                <span>🔄 ${post.shares} Shares</span>
            </div>
            <button class="btn btn-outline-secondary d-flex align-items-center like-btn">
                <span>Not interested</span>
            </button>
        </div>
    </div>
    `
}

fakePosts.forEach((post, idx) => {
    const post_li = get_social_media(post)
    $('.container').append(post_li);
});

$('.like-btn').click(function () {
    console.log($(this));

    $(this).closest(".card.block").fadeOut(1000, function () {
        $(this).remove();
    });
});
