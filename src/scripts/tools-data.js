export const postsData = [
    {
        id: 1,
        title: "Building Modern Web Applications with Astro",
        description:
            "Learn how to create lightning-fast websites using Astro's innovative island architecture and component-based development approach.",
        date: "2024-12-15",
        category: "Technology",
        superCategory: "Web Dev",
        superCategoryIcon: "⚡",
        tags: ["Astro", "Web Dev", "Performance", "SSR", "Islands"],
        author: "Sarah Johnson",
        authorAvatar: "https://picsum.photos/seed/avatar1/150/150",
        image: "https://picsum.photos/seed/astro/800/450",
        priority: 3,
    },
    {
        id: 2,
        title: "The Art of Minimalist UI Design",
        description:
            "Explore principles of minimalist design and learn how to create clean, intuitive user interfaces that prioritize content.",
        date: "2024-12-12",
        category: "Design",
        superCategory: "UI/UX",
        superCategoryIcon: "🎨",
        tags: ["UI Design", "Minimalism", "UX", "Clean Code"],
        author: "Michael Chen",
        authorAvatar: "https://picsum.photos/seed/avatar2/150/150",
        image: "https://picsum.photos/seed/design/800/450",
        priority: 8,
    },
    {
        id: 3,
        title: "JavaScript ES2024: New Features",
        description:
            "Discover the latest additions to JavaScript including new array methods, pattern matching, and improved async functionality.",
        date: "2024-12-10",
        category: "Development",
        superCategory: "JavaScript",
        superCategoryIcon: "JS",
        tags: ["JavaScript", "ES2024", "Async", "Patterns"],
        author: "Emily Rodriguez",
        authorAvatar: "https://picsum.photos/seed/avatar3/150/150",
        image: "https://picsum.photos/seed/js/800/450",
        priority: 5,
    },
    {
        id: 4,
        title: "CSS Grid vs Flexbox: Guide",
        description:
            "A comprehensive guide to understanding when to use CSS Grid versus Flexbox for different layout scenarios.",
        date: "2024-12-08",
        category: "Tutorial",
        superCategory: "CSS",
        superCategoryIcon: "🎯",
        tags: ["CSS", "Layout", "Design"],
        author: "David Park",
        authorAvatar: "https://picsum.photos/seed/avatar4/150/150",
        image: "https://picsum.photos/seed/css/800/450",
        priority: 6,
    },
    {
        id: 5,
        title: "Accessibility First",
        description:
            "Learn how to make your websites accessible to everyone through proper semantic HTML, ARIA labels, and keyboard navigation.",
        date: "2024-12-05",
        category: "Technology",
        superCategory: "A11y",
        superCategoryIcon: "♿",
        tags: ["Accessibility", "A11y", "Inclusive", "ARIA"],
        author: "Lisa Thompson",
        authorAvatar: "https://picsum.photos/seed/avatar5/150/150",
        image: "https://picsum.photos/seed/a11y/800/450",
        priority: 4,
    },
    {
        id: 6,
        title: "Mastering TypeScript Patterns",
        description:
            "Take your TypeScript skills to the next level with advanced type patterns, generics, and real-world best practices.",
        date: "2024-12-03",
        category: "Development",
        superCategory: "TypeScript",
        superCategoryIcon: "TS",
        tags: ["TypeScript", "Advanced", "Patterns"],
        author: "Alex Kumar",
        authorAvatar: "https://picsum.photos/seed/avatar6/150/150",
        image: "https://picsum.photos/seed/ts/800/450",
        priority: 7,
    },
];

export const generateHue = (str, offset = 0) => {
    if (!str) return 210;
    let hash = 0;
    for (let i = 0; i < str.length; i++)
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return (Math.abs(hash) + offset) % 360;
};

export const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

export const getRating = (priority) => {
    const score = Math.max(0.25, (21 - priority) * 0.25);
    return { score: score.toFixed(2), fillPct: (score / 5) * 100 };
};
