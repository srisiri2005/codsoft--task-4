/* ==========================================================================
   AURA.AI RECOMMENDER SYSTEM ENGINE LOGIC
   ========================================================================== */

// 1. DATA STORES: MOCK DATASETS
const MOVIES = [
    {
        id: 1,
        title: "Inception",
        genres: ["Sci-Fi", "Thriller", "Action"],
        rating: 9.2,
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        gradient: "linear-gradient(135deg, #1e1e2f, #3a1c1c)",
        icon: "film"
    },
    {
        id: 2,
        title: "Dune: Part Two",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        rating: 9.5,
        description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
        gradient: "linear-gradient(135deg, #2d2015, #4a341e)",
        icon: "film"
    },
    {
        id: 3,
        title: "The Godfather",
        genres: ["Drama", "Crime"],
        rating: 9.7,
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        gradient: "linear-gradient(135deg, #111, #2d2d2d)",
        icon: "film"
    },
    {
        id: 4,
        title: "Interstellar",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        rating: 9.3,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival in a dying world.",
        gradient: "linear-gradient(135deg, #111e38, #1c152d)",
        icon: "film"
    },
    {
        id: 5,
        title: "Parasite",
        genres: ["Drama", "Thriller", "Comedy"],
        rating: 9.0,
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        gradient: "linear-gradient(135deg, #1c2d22, #1b262d)",
        icon: "film"
    },
    {
        id: 6,
        title: "Spirited Away",
        genres: ["Adventure", "Fantasy", "Animation"],
        rating: 9.1,
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
        gradient: "linear-gradient(135deg, #1c322d, #3c2a1c)",
        icon: "film"
    },
    {
        id: 7,
        title: "The Dark Knight",
        genres: ["Action", "Crime", "Thriller"],
        rating: 9.4,
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
        gradient: "linear-gradient(135deg, #15222d, #1c1c1c)",
        icon: "film"
    },
    {
        id: 8,
        title: "Pulp Fiction",
        genres: ["Crime", "Drama", "Thriller"],
        rating: 9.2,
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        gradient: "linear-gradient(135deg, #2d1c1c, #32251c)",
        icon: "film"
    },
    {
        id: 9,
        title: "Whiplash",
        genres: ["Drama", "Music"],
        rating: 8.9,
        description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing.",
        gradient: "linear-gradient(135deg, #2d261c, #111)",
        icon: "film"
    },
    {
        id: 10,
        title: "Blade Runner 2049",
        genres: ["Sci-Fi", "Mystery", "Thriller"],
        rating: 8.8,
        description: "A new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos.",
        gradient: "linear-gradient(135deg, #112d3c, #2d1c3a)",
        icon: "film"
    },
    {
        id: 11,
        title: "Get Out",
        genres: ["Thriller", "Horror", "Mystery"],
        rating: 8.5,
        description: "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception eventually reaches a boiling point.",
        gradient: "linear-gradient(135deg, #1c1c2d, #1c2d2d)",
        icon: "film"
    },
    {
        id: 12,
        title: "Grand Budapest Hotel",
        genres: ["Comedy", "Drama", "Adventure"],
        rating: 8.4,
        description: "A writer relates his adventures at a renowned European resort hotel between the first and second World Wars with a concierge which is wrongly framed for murder.",
        gradient: "linear-gradient(135deg, #3c1c2d, #2d1c30)",
        icon: "film"
    },
    {
        id: 13,
        title: "Into the Spider-Verse",
        genres: ["Action", "Animation", "Sci-Fi"],
        rating: 9.0,
        description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat.",
        gradient: "linear-gradient(135deg, #2d1c38, #1c263c)",
        icon: "film"
    },
    {
        id: 14,
        title: "The Matrix",
        genres: ["Action", "Sci-Fi", "Thriller"],
        rating: 9.2,
        description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception.",
        gradient: "linear-gradient(135deg, #152d1c, #111)",
        icon: "film"
    },
    {
        id: 15,
        title: "Knives Out",
        genres: ["Mystery", "Comedy", "Thriller"],
        rating: 8.2,
        description: "A detective investigates the death of a patriarch of an eccentric, combative family, revealing dark secrets and multiple motives.",
        gradient: "linear-gradient(135deg, #222d1c, #2a2d3c)",
        icon: "film"
    }
];

const BOOKS = [
    {
        id: 1,
        title: "Atomic Habits",
        genres: ["Self-Help", "Business", "Psychology"],
        rating: 9.3,
        description: "A supremely practical guide to breaking bad habits and building good ones, showing how tiny daily variations compound into massive life transformations.",
        gradient: "linear-gradient(135deg, #281d3c, #1a2c3a)",
        icon: "book-open"
    },
    {
        id: 2,
        title: "Dune",
        genres: ["Sci-Fi", "Fantasy", "Adventure"],
        rating: 9.1,
        description: "Set in the far future amidst a sprawling feudal interstellar empire, this masterpiece follows Paul Atreides as his family accepts control of desert planet Arrakis.",
        gradient: "linear-gradient(135deg, #2a1c15, #422d1a)",
        icon: "book-open"
    },
    {
        id: 3,
        title: "Sapiens",
        genres: ["History", "Science", "Philosophy"],
        rating: 9.4,
        description: "Renowned historian Yuval Noah Harari spans the whole of human history, from the very first hominids to walk the Earth to the radical breakthroughs of modern biotechnology.",
        gradient: "linear-gradient(135deg, #1b2d28, #2a201c)",
        icon: "book-open"
    },
    {
        id: 4,
        title: "The Great Gatsby",
        genres: ["Fiction", "Drama", "Classics"],
        rating: 8.7,
        description: "F. Scott Fitzgerald's third book stands as the supreme achievement of his career, exploring themes of wealth, love, and disillusionment in Jazz Age America.",
        gradient: "linear-gradient(135deg, #1c223c, #111)",
        icon: "book-open"
    },
    {
        id: 5,
        title: "Educated",
        genres: ["Biography", "Memoir", "Drama"],
        rating: 8.9,
        description: "An unforgettable memoir about a young girl who, kept out of school and isolated by survivalist parents, teaches herself enough math and grammar to enter college.",
        gradient: "linear-gradient(135deg, #1c2d3a, #1c322d)",
        icon: "book-open"
    },
    {
        id: 6,
        title: "To Kill a Mockingbird",
        genres: ["Fiction", "Classics", "Drama"],
        rating: 9.5,
        description: "Compassionate, dramatic, and deeply moving, this timeless classic takes readers to the roots of human behavior, exploring innocence and experience, kindness and cruelty.",
        gradient: "linear-gradient(135deg, #1f2b1d, #2d261c)",
        icon: "book-open"
    },
    {
        id: 7,
        title: "Thinking, Fast and Slow",
        genres: ["Psychology", "Science", "Business"],
        rating: 9.0,
        description: "Nobel laureate Daniel Kahneman takes us on a groundbreaking tour of the mind, explaining the two systems that drive the way we think and make judgments.",
        gradient: "linear-gradient(135deg, #1c1c1c, #1f2a36)",
        icon: "book-open"
    },
    {
        id: 8,
        title: "Project Hail Mary",
        genres: ["Sci-Fi", "Thriller", "Science"],
        rating: 9.2,
        description: "Ryland Grace is the sole survivor on a desperate, last-chance mission to save humanity from an extinction-level event, but he must build an unlikely alliance.",
        gradient: "linear-gradient(135deg, #152d3a, #2a1c3c)",
        icon: "book-open"
    },
    {
        id: 9,
        title: "The Silent Patient",
        genres: ["Thriller", "Mystery", "Psychology"],
        rating: 8.5,
        description: "Alicia Berenson's life is seemingly perfect. One evening her husband returns home late, and she shoots him five times in the face, and then never speaks another word.",
        gradient: "linear-gradient(135deg, #2d1c1c, #1c1c2d)",
        icon: "book-open"
    },
    {
        id: 10,
        title: "Shoe Dog",
        genres: ["Business", "Biography", "Memoir"],
        rating: 9.1,
        description: "In this candid and riveting memoir, Nike founder and board chairman Phil Knight shares the inside story of the company's early days as an intrepid startup.",
        gradient: "linear-gradient(135deg, #2d221c, #111)",
        icon: "book-open"
    },
    {
        id: 11,
        title: "The Hobbit",
        genres: ["Fantasy", "Adventure", "Classics"],
        rating: 9.3,
        description: "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life. His contentment is disturbed when the wizard Gandalf and a company of dwarves arrive.",
        gradient: "linear-gradient(135deg, #1c2d1f, #302615)",
        icon: "book-open"
    },
    {
        id: 12,
        title: "1984",
        genres: ["Sci-Fi", "Classics", "Dystopian"],
        rating: 9.2,
        description: "Winston Smith toes the Party line, rewriting history to satisfy the Ministry of Truth. With each lie he writes, Winston grows to hate the Party that seeks power.",
        gradient: "linear-gradient(135deg, #1f1f1f, #2d1515)",
        icon: "book-open"
    },
    {
        id: 13,
        title: "Circe",
        genres: ["Fantasy", "Mythology", "Fiction"],
        rating: 8.8,
        description: "In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born. Circe is a strange child, possessing the dark power of witchcraft.",
        gradient: "linear-gradient(135deg, #3c2f1c, #2a152d)",
        icon: "book-open"
    },
    {
        id: 14,
        title: "Zero to One",
        genres: ["Business", "Tech", "Entrepreneurship"],
        rating: 8.6,
        description: "The great secret of our time is that there are still uncharted frontiers to explore and new inventions to create. Peter Thiel shows how to build them.",
        gradient: "linear-gradient(135deg, #112d2d, #1c263c)",
        icon: "book-open"
    },
    {
        id: 15,
        title: "A Brief History of Time",
        genres: ["Science", "Physics", "Philosophy"],
        rating: 9.0,
        description: "Stephen Hawking's classic book explores the frontiers of physics, explaining black holes, space-time, and the origin and fate of the universe in accessible terms.",
        gradient: "linear-gradient(135deg, #15152d, #2d1c3a)",
        icon: "book-open"
    }
];

const PRODUCTS = [
    {
        id: 1,
        title: "Mechanical Keyboard",
        genres: ["Tech", "Office", "Gaming"],
        rating: 9.1,
        description: "An elegant, hot-swappable mechanical keyboard with custom linear switches and luxurious aluminum frames for pristine acoustics.",
        gradient: "linear-gradient(135deg, #1f1f2d, #2d1c30)",
        icon: "shopping-bag"
    },
    {
        id: 2,
        title: "Premium Leather Journal",
        genres: ["Office", "Fashion", "Writing"],
        rating: 8.7,
        description: "Handcrafted top-grain leather cover fitted with heavy-grade archival fountain-pen friendly paper, ideal for sketching and thoughts.",
        gradient: "linear-gradient(135deg, #2d1f15, #1d1d1d)",
        icon: "shopping-bag"
    },
    {
        id: 3,
        title: "Wireless ANC Headphones",
        genres: ["Tech", "Audio", "Travel"],
        rating: 9.3,
        description: "Audiophile-grade wireless over-ear headphones featuring hybrid active noise cancellation, custom spatial audio algorithms, and plush memory foam.",
        gradient: "linear-gradient(135deg, #152a3c, #1f1c2d)",
        icon: "shopping-bag"
    },
    {
        id: 4,
        title: "Smart Fitness Watch",
        genres: ["Tech", "Fitness", "Health"],
        rating: 8.9,
        description: "Sleek biometric wearable that tracks heart rate variability, training load indices, oxygen levels, and advanced sleep stages in real-time.",
        gradient: "linear-gradient(135deg, #202d1c, #1c2b2a)",
        icon: "shopping-bag"
    },
    {
        id: 5,
        title: "Ergonomic Office Chair",
        genres: ["Office", "Furniture", "Health"],
        rating: 9.0,
        description: "Fully adjustable ergonomic desk chair engineered with breathable mesh, lumbar adaptive support systems, and multi-position armrests.",
        gradient: "linear-gradient(135deg, #1f1f1f, #2c2c2c)",
        icon: "shopping-bag"
    },
    {
        id: 6,
        title: "Espresso Coffee Machine",
        genres: ["Kitchen", "Tech", "Gourmet"],
        rating: 9.4,
        description: "Professional-grade dual-boiler espresso machine with digital PID temperature controls and an integrated conical burr grinder.",
        gradient: "linear-gradient(135deg, #2d261c, #1c2d2d)",
        icon: "shopping-bag"
    },
    {
        id: 7,
        title: "Minimalist Leather Wallet",
        genres: ["Fashion", "Accessories", "Luxury"],
        rating: 8.6,
        description: "Ultra-slim front pocket card holder constructed from RFID-blocking vegetable-tanned leather, combining function and minimalism.",
        gradient: "linear-gradient(135deg, #2d1c1c, #1a1a1a)",
        icon: "shopping-bag"
    },
    {
        id: 8,
        title: "Portable Projector",
        genres: ["Tech", "Audio", "Entertainment"],
        rating: 8.8,
        description: "Full HD laser projector built with integrated stereo speakers, instant auto-keystone correction, and battery backup for home theater.",
        gradient: "linear-gradient(135deg, #1f152d, #1c2a3c)",
        icon: "shopping-bag"
    },
    {
        id: 9,
        title: "Professional Chef Knife",
        genres: ["Kitchen", "Gourmet", "Tools"],
        rating: 9.2,
        description: "8-inch premium kitchen knife forged from 67 layers of high-carbon Damascus steel for unparalleled edge retention and balance.",
        gradient: "linear-gradient(135deg, #1c2d25, #222)",
        icon: "shopping-bag"
    },
    {
        id: 10,
        title: "Noise-Isolating Earbuds",
        genres: ["Audio", "Tech", "Fitness"],
        rating: 8.9,
        description: "Ultra-compact true wireless earbuds with secure earhook wings, IPX7 sweatproofing, and punching bass profile for gym sessions.",
        gradient: "linear-gradient(135deg, #1c263c, #2d1c3a)",
        icon: "shopping-bag"
    },
    {
        id: 11,
        title: "Merino Wool Sweater",
        genres: ["Fashion", "Travel", "Luxury"],
        rating: 9.0,
        description: "Ultra-soft knit sweater woven from 100% fine Italian Merino wool, offering exceptional thermal insulation and breathability.",
        gradient: "linear-gradient(135deg, #251c3c, #1c2a2d)",
        icon: "shopping-bag"
    },
    {
        id: 12,
        title: "Adjustable Dumbbell Set",
        genres: ["Fitness", "Health", "Strength"],
        rating: 8.7,
        description: "All-in-one selectorized steel dumbbell set that adjusts easily from 5 to 52.5 lbs with a simple turn of a dial, saving space.",
        gradient: "linear-gradient(135deg, #1f2d22, #1c1c1c)",
        icon: "shopping-bag"
    },
    {
        id: 13,
        title: "Hydration Water Bottle",
        genres: ["Fitness", "Health", "Travel"],
        rating: 8.5,
        description: "Double-walled vacuum insulated stainless steel flask that preserves beverage temperatures for up to 24 hours cold or 12 hours hot.",
        gradient: "linear-gradient(135deg, #1c2d3a, #111)",
        icon: "shopping-bag"
    },
    {
        id: 14,
        title: "Smart Home Speaker",
        genres: ["Tech", "Audio", "Home"],
        rating: 8.6,
        description: "Voice-activated home audio center utilizing acoustic arrays to dynamically adjust sound profiles based on room layout and ambient noise.",
        gradient: "linear-gradient(135deg, #1c2c30, #2a1c22)",
        icon: "shopping-bag"
    },
    {
        id: 15,
        title: "Cold Brew Coffee Maker",
        genres: ["Kitchen", "Gourmet", "Home"],
        rating: 8.8,
        description: "Borosilicate glass carafe fitted with a micro-mesh stainless steel infuser column, extracting rich, low-acid coffee concentrates over 12-24 hours.",
        gradient: "linear-gradient(135deg, #2d261f, #1f1f2d)",
        icon: "shopping-bag"
    }
];

// 2. COLLABORATIVE FILTERING - NEIGHBOR RATINGS MATRIX
// Simulated profiles rating some of our items (id matches the datasets above)
const MOCK_NEIGHBORS = [
    {
        id: "neighbor_1",
        name: "Marcus",
        similarity: 0.92,
        avatar: "M",
        preferredCategory: "movies",
        genres: ["Sci-Fi", "Thriller", "Action"],
        ratings: {
            movies: { 1: 10, 2: 9, 4: 9, 7: 8, 10: 9, 14: 9 },
            books: { 2: 9, 8: 10, 12: 8, 15: 9 },
            products: { 1: 9, 3: 8, 8: 9, 10: 8 }
        },
        recommendationReason: "highly rated sci-fi epics like Dune and Inception."
    },
    {
        id: "neighbor_2",
        name: "Elena",
        similarity: 0.85,
        avatar: "E",
        preferredCategory: "books",
        genres: ["Drama", "Crime", "Classics", "Fiction"],
        ratings: {
            movies: { 3: 10, 5: 9, 8: 10, 12: 8 },
            books: { 4: 9, 6: 10, 11: 8, 12: 9 },
            products: { 2: 9, 7: 10, 11: 9 }
        },
        recommendationReason: "prefers character-driven dramas and timeless classics."
    },
    {
        id: "neighbor_3",
        name: "Siddharth",
        similarity: 0.78,
        avatar: "S",
        preferredCategory: "movies",
        genres: ["Adventure", "Fantasy", "Animation", "Comedy"],
        ratings: {
            movies: { 6: 10, 12: 9, 13: 9, 15: 8 },
            books: { 2: 8, 11: 10, 13: 9 },
            products: { 2: 8, 6: 9, 15: 8 }
        },
        recommendationReason: "highly engaged with creative visual arts, animation and whimsical humor."
    },
    {
        id: "neighbor_4",
        name: "Sophia",
        similarity: 0.70,
        avatar: "O",
        preferredCategory: "products",
        genres: ["Thriller", "Mystery", "Psychology", "Tech"],
        ratings: {
            movies: { 1: 8, 10: 8, 11: 9, 15: 9 },
            books: { 1: 9, 7: 9, 9: 10 },
            products: { 1: 8, 3: 9, 4: 9, 14: 8 }
        },
        recommendationReason: "loves analytical self-help, cerebral mysteries, and smart devices."
    },
    {
        id: "neighbor_5",
        name: "Aron",
        similarity: 0.62,
        avatar: "A",
        preferredCategory: "products",
        genres: ["Fitness", "Health", "Science", "Business"],
        ratings: {
            movies: { 4: 9, 9: 8, 14: 8 },
            books: { 1: 8, 3: 9, 7: 8, 10: 10, 14: 9 },
            products: { 4: 9, 5: 9, 12: 10, 13: 8 }
        },
        recommendationReason: "focused primarily on health metrics, scientific non-fiction and productivity gear."
    }
];

// STATE MANAGEMENT
const STATE = {
    activeCategory: "movies",
    selectedGenres: [],
    intensityWeight: 7,
    anchorItem: null,
    recommendations: [],
    selectedNeighbor: null
};

// DOM ELEMENTS
const DOM = {
    canvas: document.getElementById("luxury-bg-canvas"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    chipsContainer: document.getElementById("genres-chips"),
    slider: document.getElementById("preference-weight"),
    sliderVal: document.getElementById("weight-value"),
    favInput: document.getElementById("fav-item-input"),
    autocompleteList: document.getElementById("autocomplete-list"),
    findBtn: document.getElementById("find-recommendations-btn"),
    resultsCount: document.getElementById("results-count-text"),
    sortFilter: document.getElementById("sort-filter"),
    recomGrid: document.getElementById("recommendations-container"),
    bubbleChartContainer: document.getElementById("bubble-chart-container"),
    neighborPanel: document.getElementById("neighbor-details-panel"),
    header: document.querySelector(".app-header")
};

// ==========================================================================
// 3. BACKGROUND CANVAS PARTICLE ANIMATION
// ==========================================================================
function initCanvasParticles() {
    if (!DOM.canvas) return;
    const ctx = DOM.canvas.getContext("2d");
    let width = (DOM.canvas.width = window.innerWidth);
    let height = (DOM.canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = 45;
    const colors = ["#C9A84C", "#A88936", "#555555", "#222222"];
    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener("resize", () => {
        width = DOM.canvas.width = window.innerWidth;
        height = DOM.canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 100;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedY = -(Math.random() * 0.4 + 0.1);
            this.speedX = Math.random() * 0.3 - 0.15;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.4 + 0.1;
            this.baseOpacity = this.opacity;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;

            // Loop back when particle drifts off-screen
            if (this.y < -20 || this.x < -20 || this.x > width + 20) {
                this.reset();
            }

            // Mouse interaction (push away)
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 1.5;
                    this.y += Math.sin(angle) * force * 1.5;
                    this.opacity = Math.min(0.8, this.baseOpacity + force * 0.3);
                } else {
                    if (this.opacity > this.baseOpacity) {
                        this.opacity -= 0.01;
                    }
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
        // Stagger positions across screen height on start
        particles[i].y = Math.random() * height;
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw deep cinematic gradient in canvas background
        const grad = ctx.createRadialGradient(width/2, height/2, 10, width/2, height/2, Math.max(width, height));
        grad.addColorStop(0, "#080808");
        grad.addColorStop(1, "#020202");
        ctx.fillStyle = grad;
        ctx.globalAlpha = 1;
        ctx.fillRect(0, 0, width, height);

        particles.forEach((p) => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    animate();
}

// ==========================================================================
// 4. PREFERENCE SELECTION CHIPS GENERATOR
// ==========================================================================
function getUniqueGenresForCategory(category) {
    let dataset = [];
    if (category === "movies") dataset = MOVIES;
    else if (category === "books") dataset = BOOKS;
    else if (category === "products") dataset = PRODUCTS;

    const genresSet = new Set();
    dataset.forEach(item => {
        // Movies/books have 'genres', products have 'genres' or we map 'category' to it.
        const tags = item.genres || item.category;
        if (tags) {
            tags.forEach(t => genresSet.add(t));
        }
    });
    return Array.from(genresSet).sort();
}

function renderGenreChips() {
    if (!DOM.chipsContainer) return;
    DOM.chipsContainer.innerHTML = "";
    
    const genres = getUniqueGenresForCategory(STATE.activeCategory);
    
    genres.forEach(genre => {
        const isSelected = STATE.selectedGenres.includes(genre);
        const chip = document.createElement("button");
        chip.className = `pref-chip ${isSelected ? 'selected' : ''}`;
        chip.type = "button";
        
        // Custom decorative diamond icon inside chips
        chip.innerHTML = `
            <span class="chip-dot">✦</span>
            <span class="chip-text">${genre}</span>
        `;
        
        chip.addEventListener("click", () => {
            toggleGenreSelection(genre, chip);
        });
        DOM.chipsContainer.appendChild(chip);
    });
}

function toggleGenreSelection(genre, chipElement) {
    const idx = STATE.selectedGenres.indexOf(genre);
    if (idx === -1) {
        STATE.selectedGenres.push(genre);
        chipElement.classList.add("selected");
    } else {
        STATE.selectedGenres.splice(idx, 1);
        chipElement.classList.remove("selected");
    }
}

// ==========================================================================
// 5. AUTOCOMPLETE REFERENCE SEARCH FOR ANCHOR ITEM
// ==========================================================================
function getDatasetForCategory(category) {
    if (category === "movies") return MOVIES;
    if (category === "books") return BOOKS;
    if (category === "products") return PRODUCTS;
    return [];
}

function setupAutocomplete() {
    if (!DOM.favInput) return;
    
    DOM.favInput.addEventListener("input", function() {
        const val = this.value.trim().toLowerCase();
        closeAutocompleteList();
        if (!val) return;
        
        const currentData = getDatasetForCategory(STATE.activeCategory);
        const matches = currentData.filter(item => item.title.toLowerCase().includes(val));
        
        if (matches.length === 0) return;
        
        DOM.autocompleteList.style.display = "block";
        matches.forEach(match => {
            const div = document.createElement("div");
            div.className = "autocomplete-item";
            div.innerHTML = `<strong>${match.title}</strong> — <span style="font-size:0.75rem; color:#888;">${match.genres ? match.genres.join(', ') : ''}</span>`;
            
            div.addEventListener("click", () => {
                DOM.favInput.value = match.title;
                STATE.anchorItem = match;
                closeAutocompleteList();
            });
            DOM.autocompleteList.appendChild(div);
        });
    });
    
    document.addEventListener("click", (e) => {
        if (e.target !== DOM.favInput) {
            closeAutocompleteList();
        }
    });
}

function closeAutocompleteList() {
    if (DOM.autocompleteList) {
        DOM.autocompleteList.innerHTML = "";
        DOM.autocompleteList.style.display = "none";
    }
}

// ==========================================================================
// 6. HYBRID RECOMMENDATION ALGORITHM ENGINE
// ==========================================================================
function runRecommendationEngine() {
    const category = STATE.activeCategory;
    const dataset = getDatasetForCategory(category);
    const selectedTags = STATE.selectedGenres;
    const weight = STATE.intensityWeight;
    const anchor = STATE.anchorItem;
    
    // Fallback: If no genres selected, choose the first 2 unique genres as defaults
    const activeTags = selectedTags.length > 0 ? selectedTags : getUniqueGenresForCategory(category).slice(0, 2);
    
    // A. CALCULATE CONTENT-BASED SCORES
    // ----------------------------------------------------
    const contentScores = dataset.map(item => {
        const itemTags = item.genres || item.category || [];
        
        // 1. Tag overlap (Cosine-like score calculation)
        const overlap = itemTags.filter(t => activeTags.includes(t)).length;
        const totalTags = Array.from(new Set([...itemTags, ...activeTags])).length;
        let genreScore = totalTags > 0 ? (overlap / totalTags) : 0;
        
        // Amplify genre score using slider weight (intensity)
        genreScore = genreScore * (weight / 10);
        
        // 2. Anchor item similarity (if user entered a favorite item reference)
        let anchorSimilarity = 0;
        if (anchor) {
            if (item.id === anchor.id) {
                // Perfect similarity is excluded since it is the reference item itself
                anchorSimilarity = -1;
            } else {
                // Jaccard similarity of tags
                const anchorTags = anchor.genres || anchor.category || [];
                const anchorOverlap = itemTags.filter(t => anchorTags.includes(t)).length;
                const anchorTotal = Array.from(new Set([...itemTags, ...anchorTags])).length;
                
                // Add a boost for description-based tag match (simulating TF-IDF matching)
                const wordOverlap = checkWordOverlap(item.description, anchor.description);
                
                anchorSimilarity = (anchorTotal > 0 ? (anchorOverlap / anchorTotal) : 0) * 0.7 + wordOverlap * 0.3;
            }
        }
        
        // Combined Content score normalized to [0, 100]
        let contentScoreRaw = genreScore * 100;
        if (anchorSimilarity === -1) {
            contentScoreRaw = 0; // Filter out the anchor item from recommendations
        } else if (anchorSimilarity > 0) {
            contentScoreRaw = contentScoreRaw * 0.6 + anchorSimilarity * 100 * 0.4;
        }
        
        return {
            id: item.id,
            score: Math.min(100, Math.max(0, contentScoreRaw))
        };
    });

    // B. CALCULATE USER-BASED COLLABORATIVE FILTERING SCORES
    // ----------------------------------------------------
    // 1. Compute similarity vector between active user's taste and mock profiles
    const neighborSimilarities = MOCK_NEIGHBORS.map(neighbor => {
        // Measure Jaccard similarity between active genres and the neighbor's list of genres
        const neighborTags = neighbor.genres;
        const intersection = neighborTags.filter(t => activeTags.includes(t)).length;
        const union = Array.from(new Set([...neighborTags, ...activeTags])).length;
        const genreSim = union > 0 ? (intersection / union) : 0;
        
        // Normalize similarity based on category overlap
        const categoryMatch = neighbor.preferredCategory === category ? 1.0 : 0.4;
        
        const finalSim = (genreSim * 0.7 + categoryMatch * 0.3);
        
        // Dynamically save the calculated similarity to show in the SVG taste space!
        neighbor.similarity = finalSim;
        
        return {
            neighbor,
            similarity: finalSim
        };
    });

    // 2. Predict items based on similarity-weighted neighbor ratings
    const collaborativeScores = dataset.map(item => {
        let weightedSum = 0;
        let similaritySum = 0;
        
        neighborSimilarities.forEach(({ neighbor, similarity }) => {
            // Check if neighbor has a rating for this item
            const neighborCategoryRatings = neighbor.ratings[category];
            if (neighborCategoryRatings && neighborCategoryRatings[item.id]) {
                const rating = neighborCategoryRatings[item.id]; // scale 1-10
                weightedSum += similarity * rating;
                similaritySum += similarity;
            }
        });
        
        // Collaborative rating prediction normalized to [0, 100]
        const predictedRating = similaritySum > 0 ? (weightedSum / similaritySum) : 5; // default center rating
        const collaborativeScore = predictedRating * 10;
        
        return {
            id: item.id,
            score: collaborativeScore
        };
    });

    // C. HYBRID RANKED SYNTHESIS (60% Content-Based + 40% Collaborative Filtering)
    // ----------------------------------------------------
    const hybridScores = dataset.map((item, index) => {
        const content = contentScores.find(s => s.id === item.id).score;
        const collab = collaborativeScores.find(s => s.id === item.id).score;
        
        // Blend components
        let blendedScore = 0.55 * content + 0.45 * collab;
        
        // Boost slightly based on base item popularity (scale 1-10) to mimic ranking optimization
        const popularityBoost = (item.rating - 7) * 3; 
        blendedScore = Math.min(99, Math.max(10, blendedScore + popularityBoost));
        
        // Generate dynamic explanation reason based on weights
        let reason = "";
        const matchedActiveGenres = (item.genres || item.category || []).filter(g => activeTags.includes(g));
        
        if (anchor && (item.genres || item.category || []).some(g => (anchor.genres || anchor.category || []).includes(g))) {
            reason = `✦ Recommended based on similarity to '${anchor.title}' & shared ${matchedActiveGenres[0] || 'genres'}.`;
        } else if (matchedActiveGenres.length > 0) {
            reason = `✦ Aligns with your preference for ${matchedActiveGenres.slice(0, 2).join(' & ')} (${Math.round(content)}% Content score).`;
        } else {
            reason = `✦ Highly rated by users sharing an average of ${Math.round(neighborSimilarities[0].similarity * 100)}% taste overlap.`;
        }

        return {
            ...item,
            matchScore: Math.round(blendedScore),
            explanation: reason,
            contentScore: Math.round(content),
            collabScore: Math.round(collab)
        };
    });

    // Exclude anchor item itself from recommending to user
    let finalRecommendations = hybridScores;
    if (anchor) {
        finalRecommendations = hybridScores.filter(item => item.id !== anchor.id);
    }
    
    // Default Sorting (Match score desc)
    finalRecommendations.sort((a, b) => b.matchScore - a.matchScore);
    
    STATE.recommendations = finalRecommendations;
    
    // Dynamically update bubble chart with new similarities
    renderTasteSpaceChart();
}

function checkWordOverlap(str1, str2) {
    if (!str1 || !str2) return 0;
    const words1 = str1.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(/\s+/);
    const words2 = str2.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(/\s+/);
    
    // Stopwords filter
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'about', 'by', 'who'];
    const filtered1 = words1.filter(w => w.length > 3 && !stopWords.includes(w));
    const filtered2 = words2.filter(w => w.length > 3 && !stopWords.includes(w));
    
    const intersection = filtered1.filter(w => filtered2.includes(w));
    const union = Array.from(new Set([...filtered1, ...filtered2]));
    
    return union.length > 0 ? (intersection.length / union.length) : 0;
}

// ==========================================================================
// 7. RENDER RECOMMENDATION RESULTS GRID
// ==========================================================================
function renderRecommendations() {
    if (!DOM.recomGrid) return;
    
    // Show Loading state first
    DOM.recomGrid.innerHTML = `
        <div class="recommendation-loader">
            <div class="spinner"></div>
            <p>Projecting Taste Vectors...</p>
        </div>
    `;
    
    setTimeout(() => {
        DOM.recomGrid.innerHTML = "";
        
        let displayList = [...STATE.recommendations];
        const sortBy = DOM.sortFilter.value;
        
        // Apply Sorts
        if (sortBy === "rating") {
            displayList.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "alphabetical") {
            displayList.sort((a, b) => a.title.localeCompare(b.title));
        } else {
            displayList.sort((a, b) => b.matchScore - a.matchScore);
        }
        
        // Take top 6 picks
        const top6 = displayList.slice(0, 6);
        DOM.resultsCount.innerText = `Top 6 recommendations in ${STATE.activeCategory}`;
        
        if (top6.length === 0) {
            DOM.recomGrid.innerHTML = `
                <div class="no-results-placeholder">
                    <div class="placeholder-icon-container">
                        <i data-lucide="help-circle" class="placeholder-icon"></i>
                    </div>
                    <h3>No items match your preferences</h3>
                    <p>Try widening your genre choices or reducing weight levels.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        top6.forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "recom-card glass-card";
            
            // Subtitles/meta string
            let subtitle = "";
            if (item.author) subtitle = `by ${item.author}`;
            else if (item.price) subtitle = `$${item.price.toFixed(2)}`;
            else subtitle = `Rating: ${item.rating}/10`;
            
            const tagsHTML = (item.genres || item.category || [])
                .map(t => `<span class="card-tag">${t}</span>`).join("");
                
            card.innerHTML = `
                <div class="card-cover" style="background: ${item.gradient || 'linear-gradient(135deg, #111, #222)'}">
                    <div class="card-gradient-overlay"></div>
                    <div class="cover-visual" style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2240%22 fill=%22none%22 stroke=%22rgba(201,168,76,0.03)%22 stroke-width=%228%22/></svg>');"></div>
                    <i data-lucide="${item.icon || 'film'}" class="card-category-icon"></i>
                    <div class="match-badge">
                        <i data-lucide="sparkles" class="match-badge-icon"></i>
                        <span class="match-score-text" data-score="${item.matchScore}">0% Match</span>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-info">
                        <div class="card-header-row">
                            <h3 class="card-title">${item.title}</h3>
                        </div>
                        <div class="card-meta">
                            <i data-lucide="star" style="width:12px; height:12px; fill:var(--accent-gold); stroke:none;"></i>
                            <span>${subtitle}</span>
                        </div>
                        <p class="card-desc">${item.description}</p>
                        <div class="card-tags">
                            ${tagsHTML}
                        </div>
                    </div>
                    <div class="card-reason">
                        <i data-lucide="cpu" class="reason-icon"></i>
                        <span class="reason-text">${item.explanation}</span>
                    </div>
                </div>
            `;
            
            DOM.recomGrid.appendChild(card);
            
            // Staggered fade-in delay animation trigger
            setTimeout(() => {
                card.classList.add("loaded");
                // Animate match score numerical counter
                animateCounter(card.querySelector(".match-score-text"), item.matchScore);
            }, index * 100);
        });
        
        lucide.createIcons();
    }, 850);
}

// Numerical Counter Animator
function animateCounter(element, targetValue) {
    if (!element) return;
    let currentValue = 0;
    const duration = 900; // ms
    const increment = targetValue / (duration / 16);
    
    function update() {
        currentValue += increment;
        if (currentValue >= targetValue) {
            element.innerText = `${targetValue}% Match`;
        } else {
            element.innerText = `${Math.floor(currentValue)}% Match`;
            requestAnimationFrame(update);
        }
    }
    update();
}

// ==========================================================================
// 8. TASTE SPACE VECTOR BUBBLE CLUSTER MAP (SVG)
// ==========================================================================
function renderTasteSpaceChart() {
    if (!DOM.bubbleChartContainer) return;
    
    // Sort neighbors so nearest displays prominent
    const neighbors = [...MOCK_NEIGHBORS].sort((a,b) => b.similarity - a.similarity);
    
    const svgWidth = 500;
    const svgHeight = 350;
    const centerX = svgWidth / 2;
    const centerY = svgHeight / 2;
    
    // Render inline SVG
    let svgContent = `
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <!-- Glowing central radial gradient -->
                <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#C9A84C" stop-opacity="0.25"/>
                    <stop offset="100%" stop-color="#C9A84C" stop-opacity="0"/>
                </radialGradient>
                <!-- Gold bubble gradients -->
                <radialGradient id="goldBubble" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#FFF0C4"/>
                    <stop offset="30%" stop-color="#C9A84C"/>
                    <stop offset="100%" stop-color="#725B1D"/>
                </radialGradient>
                <!-- Neighbor charcoal bubble gradients -->
                <radialGradient id="charcoalBubble" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#555"/>
                    <stop offset="70%" stop-color="#181818"/>
                    <stop offset="100%" stop-color="#080808"/>
                </radialGradient>
            </defs>
            
            <!-- Ambient radar grid lines -->
            <circle cx="${centerX}" cy="${centerY}" r="50" fill="none" stroke="rgba(201, 168, 76, 0.08)" stroke-width="1"/>
            <circle cx="${centerX}" cy="${centerY}" r="100" fill="none" stroke="rgba(201, 168, 76, 0.05)" stroke-width="1"/>
            <circle cx="${centerX}" cy="${centerY}" r="150" fill="none" stroke="rgba(201, 168, 76, 0.03)" stroke-width="1"/>
            
            <line x1="${centerX}" y1="${centerY - 160}" x2="${centerX}" y2="${centerY + 160}" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
            <line x1="${centerX - 220}" y1="${centerY}" x2="${centerX + 220}" y2="${centerY}" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
            
            <circle cx="${centerX}" cy="${centerY}" r="90" fill="url(#centerGlow)"/>
    `;
    
    // Plot neighbor coordinate bubbles around center "YOU" bubble
    // Angular spacing
    const angles = [0.2, 1.4, 2.6, 3.8, 5.0]; // Radians
    
    neighbors.forEach((n, idx) => {
        const similarity = n.similarity; // ranges from 0.4 to 0.98
        
        // Distance is inversely proportional to similarity
        // Higher similarity = closer to Center (100px - 140px range)
        const baseDistance = 200 - (similarity * 150); // maps distance to [50px, 140px]
        
        const angle = angles[idx];
        const nX = centerX + Math.cos(angle) * baseDistance;
        const nY = centerY + Math.sin(angle) * baseDistance;
        
        // Save these computed coords into neighbor object for interaction triggers
        n.coordX = nX;
        n.coordY = nY;
        
        const sizeRadius = 22 + (similarity * 12); // larger size = more similar
        const strokeOpacity = similarity * 0.8;
        
        // Connecting line
        svgContent += `
            <line x1="${centerX}" y1="${centerY}" x2="${nX}" y2="${nY}" 
                  stroke="#C9A84C" stroke-opacity="${similarity * 0.25}" 
                  stroke-width="${similarity * 3}" stroke-dasharray="3,3"/>
        `;
        
        // Bubble group with mouse triggers
        svgContent += `
            <g class="cluster-bubble" data-neighbor-id="${n.id}" transform="translate(0, 0)">
                <!-- Halo border glow -->
                <circle cx="${nX}" cy="${nY}" r="${sizeRadius + 4}" fill="none" 
                        stroke="#C9A84C" stroke-opacity="${strokeOpacity}" stroke-width="1"/>
                
                <!-- Inner circle -->
                <circle cx="${nX}" cy="${nY}" r="${sizeRadius}" fill="url(#charcoalBubble)" 
                        stroke="rgba(255,255,255,0.1)"/>
                
                <!-- Text Initial -->
                <text x="${nX}" y="${nY + 5}" font-family="var(--font-heading)" font-size="12" 
                      fill="#C9A84C" font-weight="800" text-anchor="middle">${n.avatar}</text>
            </g>
        `;
    });
    
    // Central "YOU" Bubble
    svgContent += `
        <g transform="translate(0,0)">
            <!-- Outer gold glow ring -->
            <circle class="bubble-pulse" cx="${centerX}" cy="${centerY}" r="32" 
                    fill="none" stroke="#C9A84C" stroke-width="2" style="--base-r: 32px;"/>
            <!-- Center circle -->
            <circle cx="${centerX}" cy="${centerY}" r="22" fill="url(#goldBubble)"/>
            <text x="${centerX}" y="${centerY + 4}" font-family="var(--font-body)" font-size="10" 
                  fill="#000" font-weight="700" text-anchor="middle">YOU</text>
        </g>
        </svg>
    `;
    
    DOM.bubbleChartContainer.innerHTML = svgContent;
    
    // Add Click listeners on SVG groups
    document.querySelectorAll(".cluster-bubble").forEach(el => {
        const neighborId = el.getAttribute("data-neighbor-id");
        const neighbor = MOCK_NEIGHBORS.find(n => n.id === neighborId);
        
        el.addEventListener("mouseenter", () => {
            selectNeighborProfile(neighbor);
        });
        el.addEventListener("click", () => {
            selectNeighborProfile(neighbor);
        });
    });
    
    // Default details panels selection
    if (!STATE.selectedNeighbor) {
        selectNeighborProfile(neighbors[0]);
    }
}

function selectNeighborProfile(neighbor) {
    if (!DOM.neighborPanel) return;
    STATE.selectedNeighbor = neighbor;
    
    const matchPercentage = Math.round(neighbor.similarity * 100);
    const categoryName = neighbor.preferredCategory.charAt(0).toUpperCase() + neighbor.preferredCategory.slice(1);
    
    const chipHTML = neighbor.genres.map(g => `<span class="neighbor-chip">${g}</span>`).join("");
    
    // Find one highly rated item in this category from this neighbor
    const currentCategory = STATE.activeCategory;
    const neighborCategoryRatings = neighbor.ratings[currentCategory];
    let recommendedItemTitle = "";
    
    if (neighborCategoryRatings) {
        // Find highest rated item key
        const ratedItemIds = Object.keys(neighborCategoryRatings);
        if (ratedItemIds.length > 0) {
            // Sort by rating desc
            ratedItemIds.sort((a,b) => neighborCategoryRatings[b] - neighborCategoryRatings[a]);
            const bestId = parseInt(ratedItemIds[0]);
            
            const dataset = getDatasetForCategory(currentCategory);
            const matchingItem = dataset.find(item => item.id === bestId);
            if (matchingItem) {
                recommendedItemTitle = matchingItem.title;
            }
        }
    }
    
    if (!recommendedItemTitle) {
        // Fallback title
        recommendedItemTitle = currentCategory === "movies" ? "Dune" : "Atomic Habits";
    }
    
    DOM.neighborPanel.innerHTML = `
        <div class="neighbor-header">
            <span class="neighbor-name">${neighbor.name}</span>
            <span class="neighbor-match-score">${matchPercentage}% Match</span>
        </div>
        <div class="neighbor-taste-title">Taste Profile</div>
        <div class="neighbor-chips">
            ${chipHTML}
        </div>
        <div class="neighbor-recom-title">Endorsed Recommendation</div>
        <div class="neighbor-item-recommend">
            <i data-lucide="award" class="neighbor-recom-icon"></i>
            <div>
                <strong style="color:var(--text-primary); font-family:var(--font-heading);">${recommendedItemTitle}</strong>
                <p style="font-size:0.68rem; color:var(--text-secondary); margin-top:0.15rem;">Highly rated because Marcus ${neighbor.recommendationReason}</p>
            </div>
        </div>
    `;
    
    lucide.createIcons();
}

// ==========================================================================
// 9. APP INITIALIZATION & EVENT REGISTERING
// ==========================================================================
function initApp() {
    // A. Initialize Interactive Canvas
    initCanvasParticles();
    
    // B. Setup Header Scroll Glow Action
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            DOM.header.classList.add("scrolled");
        } else {
            DOM.header.classList.remove("scrolled");
        }
    });

    // C. Setup Category Tab Switching
    DOM.tabBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            DOM.tabBtns.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            
            STATE.activeCategory = this.getAttribute("data-category");
            STATE.selectedGenres = [];
            STATE.anchorItem = null;
            if (DOM.favInput) {
                DOM.favInput.value = "";
            }
            
            // Re-render chips and clear results placeholder
            renderGenreChips();
            closeAutocompleteList();
            
            DOM.recomGrid.innerHTML = `
                <div class="no-results-placeholder">
                    <div class="placeholder-icon-container">
                        <i data-lucide="sparkles" class="placeholder-icon"></i>
                    </div>
                    <h3>Taste Switched to ${STATE.activeCategory.charAt(0).toUpperCase() + STATE.activeCategory.slice(1)}</h3>
                    <p>Select genres and click 'Analyze & Recommend' to launch computations for this category.</p>
                </div>
            `;
            lucide.createIcons();
        });
    });

    // D. Setup Weight Intensity Slider
    if (DOM.slider && DOM.sliderVal) {
        DOM.slider.addEventListener("input", function() {
            const val = this.value;
            STATE.intensityWeight = parseInt(val);
            DOM.sliderVal.innerText = `${val}/10`;
        });
    }

    // E. Setup Autocomplete Searching
    setupAutocomplete();
    
    // F. Setup recommendation click action
    if (DOM.findBtn) {
        DOM.findBtn.addEventListener("click", () => {
            // Compute
            runRecommendationEngine();
            // Render
            renderRecommendations();
            
            // Scroll down to results panel smoothly
            setTimeout(() => {
                const resultsSection = document.getElementById("recommender");
                if (resultsSection) {
                    window.scrollTo({
                        top: resultsSection.offsetTop - 80,
                        behavior: "smooth"
                    });
                }
            }, 200);
        });
    }
    
    // G. Setup Sort Filter update actions
    if (DOM.sortFilter) {
        DOM.sortFilter.addEventListener("change", () => {
            if (STATE.recommendations.length > 0) {
                renderRecommendations();
            }
        });
    }

    // H. Initial Render
    renderGenreChips();
    runRecommendationEngine(); // Pre-calculate initial model space
    renderTasteSpaceChart();
    
    // Initial Icons create
    lucide.createIcons();
}

// Fire initialization on DOM Load
document.addEventListener("DOMContentLoaded", initApp);
