import { motion } from "framer-motion";
import { Link } from "wouter";
import { POSTS, CATEGORIES } from "@/data/posts";
import { SEO } from "@/components/SEO";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Home() {
  const featuredPost = POSTS[0];
  const recentPosts = POSTS.slice(1, 7);

  return (
    <AppLayout>
      <SEO title="Home" />
      
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-foreground">
        <div className="absolute inset-0">
          <img 
            src="/src/assets/images/hero.png" 
            alt="Wellness studio background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent" />
        </div>
        
        <div className="container relative mx-auto px-4 md:px-6 pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col md:flex-row items-end gap-12">
          <div className="max-w-2xl flex-1 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-primary/20 text-primary-foreground font-medium rounded-full text-sm mb-6 border border-primary/30">
                Featured Article
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
                {featuredPost.title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-xl">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 mb-8 text-sm text-white/60">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/30 flex items-center justify-center text-xs font-bold text-white">
                    {featuredPost.author.avatar}
                  </div>
                  <span>{featuredPost.author.name}</span>
                </div>
                <span>•</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <Button size="lg" className="rounded-full shadow-lg hover-elevate-2 font-medium" asChild>
                <Link href={`/article/${featuredPost.slug}`}>
                  Read Article <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="flex overflow-x-auto pb-4 -mb-4 gap-4 md:gap-8 hide-scrollbar justify-start md:justify-center">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  href={`/articles?category=${cat.name.replace(' ', '+')}`}
                  className="flex flex-col items-center gap-2 group min-w-[100px]"
                >
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <span className="font-serif font-bold text-lg">{cat.name.charAt(0)}</span>
                  </div>
                  <span className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Latest Insights</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">Expert advice, actionable tips, and the latest science to fuel your wellness journey.</p>
            </div>
            <Button variant="outline" className="hidden md:flex rounded-full" asChild>
              <Link href="/articles">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link href={`/article/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden">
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
          
          <div className="mt-10 md:hidden flex justify-center">
            <Button variant="outline" className="rounded-full w-full max-w-sm" asChild>
              <Link href="/articles">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary/5 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 150%, hsl(var(--primary)), transparent 50%)' }} />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center bg-card p-10 md:p-16 rounded-3xl shadow-xl border border-border">
            <div className="h-16 w-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Join our wellness community</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Get weekly science-backed tips on nutrition, workouts, and mental wellbeing delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="h-12 rounded-full px-6 bg-background text-base"
                required
              />
              <Button type="submit" size="lg" className="h-12 rounded-full px-8 shrink-0 hover-elevate-2 font-medium">
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">We respect your privacy. No spam, ever.</p>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
