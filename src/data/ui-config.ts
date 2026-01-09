export const uiConfig = {
  search: {
    filterOrder: [
      "filterType",
      "superCategory", 
      "category",
      "tags",
      "author",
      "year",
      "searchMode",
      "sort"
    ],

    superCategoryFilter: {
      title: "Super Category:",
      buttonStyle: "super-cat-soft",
      hoverEffect: "translate",
      animationDelay: 50
    },
    categoryFilter: {
      title: "Category:",
      buttonStyle: "cat-soft",
      iconEnabled: true,
      hoverEffect: "translate",
      animationDelay: 30
    },
    tagsFilter: {
      title: "Tags:",
      buttonStyle: "tag-soft",
      maxVisible: 20,
      hoverEffect: "scale",
      animationDelay: 25
    },
    authorFilter: {
      title: "Author:",
      buttonStyle: "author-soft",
      avatarEnabled: true,
      hoverEffect: "translate",
      animationDelay: 35
    },
    yearFilter: {
      title: "Year:",
      buttonStyle: "year-soft",
      hoverEffect: "translate",
      animationDelay: 40
    },
    filterType: {
      title: "Filter Type:",
      buttons: [
        {
          id: "all",
          label: "All Posts",
          title: "Show all posts",
          default: true,
          color: "primary"
        },
        {
          id: "recent", 
          label: "Recent",
          title: "Sort by newest first",
          color: "surface"
        },
        {
          id: "high-rating",
          label: "High Rating", 
          title: "Show posts with highest star ratings first",
          color: "surface"
        }
      ]
    },
    sortOptions: [
      {
        value: "relevance",
        label: "Relevance (Best match first)",
        default: true
      },
      {
        value: "date-desc",
        label: "Newest First"
      },
      {
        value: "date-asc", 
        label: "Oldest First"
      },
      {
        value: "title",
        label: "Title A-Z"
      },
      {
        value: "title-desc",
        label: "Title Z-A"
      },
      {
        value: "priority-desc",
        label: "Author Favorite (Highest rated first)"
      },
      {
        value: "priority-asc",
        label: "Author Favorite (Lowest rated first)"
      }
    ],
    animations: {
      staggerDelay: 30,
      maxAnimationDelay: 300,
      hoverScale: 1.02,
      transitionDuration: 300
    },
    colorScheme: {
      superCategory: {
        hues: [190, 230, 270, 310, 350, 30, 70, 110, 150, 210, 250, 290],
        saturation: 65,
        lightness: 60,
        opacity: 0.15
      },
      category: {
        hues: [180, 220, 260, 300, 340, 20, 60, 100, 140, 200, 240, 280],
        saturation: 65,
        lightness: 60,
        opacity: 0.15
      },
      tags: {
        hues: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
        saturation: 70,
        lightness: 65,
        opacity: 0.15
      },
      author: {
        hues: [45, 90, 135, 180, 225, 270, 315, 15, 75, 165, 255, 345],
        saturation: 65,
        lightness: 60,
        opacity: 0.12
      },
      year: {
        hues: [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 15],
        saturation: 70,
        lightness: 65,
        opacity: 0.12
      },
      popular: {
        hues: [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 15],
        saturation: 70,
        lightness: 65,
        opacity: 0.15
      }
    }
  },
  categoryAndTag: {
    superCategorySection: {
      enabled: true,
      title: "Technology Stacks",
      description: "Browse content by major technology categories",
      icon: "🌐",
      showCount: true,
      sortBy: "count"
    },
    categorySection: {
      title: "Categories",
      description: "Explore content organized by categories",
      icon: "📁",
      showCount: true,
      sortBy: "count"
    },
    tagSection: {
      title: "Popular Tags", 
      description: "Find content by specific topics and technologies",
      icon: "🏷️",
      showCount: true,
      sortBy: "count"
    },
    animations: {
      cardEntrance: {
        duration: 600,
        easing: "ease-out",
        delayStep: 100
      },
      hover: {
        scale: 1.05,
        transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
      },
      search: {
        duration: 300,
        easing: "ease"
      }
    },
    colors: {
      superCategory: {
        gradient: {
          background: "from-blue-500/20 to-purple-500/20",
          border: "border-blue-500/10",
          icon: "text-blue-500"
        }
      },
      category: {
        gradient: {
          background: "from-blue-500/20 to-purple-500/20", 
          border: "border-blue-500/10",
          icon: "text-blue-500"
        }
      },
      tag: {
        gradient: {
          background: "from-green-500/20 to-teal-500/20",
          border: "border-green-500/10", 
          icon: "text-green-500"
        }
      }
    },
    layout: {
      grid: {
        columns: {
          sm: 1,
          md: 2, 
          lg: 3,
          xl: 4
        },
        gap: "gap-6"
      },
      card: {
        aspectRatio: "aspect-[4/3]",
        borderRadius: "rounded-2xl",
        padding: "p-6"
      }
    },
    search: {
      placeholder: "Search categories and tags...",
      debounceMs: 150,
      minLength: 0
    }
  },
  common: {
    animations: {
      fadeInUp: {
        from: {
          opacity: 0,
          transform: "translateY(30px)"
        },
        to: {
          opacity: 1, 
          transform: "translateY(0)"
        }
      },
      float: {
        from: {
          transform: "translateY(0px)"
        },
        "50%": {
          transform: "translateY(-10px)"
        },
        to: {
          transform: "translateY(0px)"
        }
      }
    },
    colors: {
      primary: "#3B82F6",
      secondary: "#8B5CF6", 
      accent: "#06B6D4",
      success: "#10B981",
      warning: "#F59E0B",
      error: "#EF4444"
    },
    responsive: {
      breakpoints: {
        sm: "640px",
        md: "768px", 
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px"
      }
    },
    shadows: {
      card: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      button: "0 2px 4px rgba(0, 0, 0, 0.1)",
      focus: "0 0 0 3px rgba(59, 130, 246, 0.1)"
    }
  }
};

export default uiConfig;