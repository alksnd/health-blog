import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { POSTS, CATEGORIES } from "@/data/posts";
import { SEO } from "@/components/SEO";
import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Articles() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") || "All";
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return POSTS.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <AppLayout>
      <SEO title="All Articles | Insights on Health & Fitness" />
      
      {/* Header */}
      <div className="bg-muted/30 pt-20 pb-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Explore the Knowledge Base</h1>
          <p className="text-lg text-muted-foreground mb-10">
            Dive into expert articles on fitness, nutrition, and mental wellbeing to support your journey.
          </p>
          
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input 
              type="search"
              placeholder="Search for topics, keywords, or articles..."
              className="h-14 pl-12 rounded-full bg-background border-border shadow-sm text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 flex flex-col md:flex-row gap-10 lg:gap-16">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-28">
            <div className="flex items-center gap-2 mb-6 text-foreground font-serif font-bold text-xl">
              <Filter className="h-5 w-5" />
              <h2>Categories</h2>
            </div>
            <ul className="flex flex-row md:flex-col flex-wrap gap-2 md:gap-1">
              <li>
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-all font-medium text-sm ${
                    activeCategory === "All" 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All Topics
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => setActiveCategory(cat.name)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-all font-medium text-sm flex justify-between items-center ${
                      activeCategory === cat.name 
                        ? "bg-primary text-primary-foreground shadow-sm" 
                        : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === cat.name ? "bg-white/20 text-white" : "bg-muted-foreground/10"
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Article Grid */}
        <div className="flex-1">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold">
              {activeCategory === "All" ? "Latest Articles" : `${activeCategory} Articles`}
            </h3>
            <span className="text-muted-foreground text-sm font-medium bg-muted px-3 py-1 rounded-full">
              {filteredPosts.length} Results
            </span>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredPosts.map((post, i) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <Link href={`/article/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-background/90 backdrop-blur text-xs font-semibold text-primary rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center text-xs text-muted-foreground mb-3 gap-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      <Link href={`/article/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-muted-foreground mb-6 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-foreground">
                          {post.author.avatar}
                        </div>
                        <span className="text-sm font-medium text-foreground">{post.author.name}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
              <h4 className="text-xl font-serif font-bold mb-2">No articles found</h4>
              <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
              <Button 
                variant="outline" 
                className="mt-6 rounded-full"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
