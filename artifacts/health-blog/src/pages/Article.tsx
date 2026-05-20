import { useParams, Link } from "wouter";
import { POSTS } from "@/data/posts";
import { SEO } from "@/components/SEO";
import { AppLayout } from "@/components/layout/AppLayout";
import NotFound from "./not-found";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, BookmarkPlus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Article() {
  const { slug } = useParams();
  const post = POSTS.find(p => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  // Get 3 related posts
  const relatedPosts = POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
  if (relatedPosts.length < 3) {
    const fill = POSTS.filter(p => p.id !== post.id && p.category !== post.category).slice(0, 3 - relatedPosts.length);
    relatedPosts.push(...fill);
  }

  return (
    <AppLayout>
      <SEO 
        title={post.title} 
        description={post.excerpt}
        image={post.image}
      />
      
      <article className="pb-24">
        {/* Article Hero */}
        <header className="pt-8 md:pt-16 pb-10 container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="mb-6">
            <Link href="/articles" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to all articles
            </Link>
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href={`/articles?category=${post.category}`}
              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wide"
            >
              {post.category}
            </Link>
            <span className="text-sm text-muted-foreground">{post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-border">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-lg font-bold text-primary-foreground shadow-inner">
                {post.author.avatar}
              </div>
              <div>
                <p className="font-bold text-foreground">{post.author.name}</p>
                <div className="flex items-center text-sm text-muted-foreground gap-2">
                  <span>{post.author.role}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full">
                <BookmarkPlus className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 md:px-6 max-w-5xl mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Article Body */}
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div 
            className="prose prose-lg md:prose-xl prose-green dark:prose-invert max-w-none 
                       prose-headings:font-serif prose-headings:font-bold prose-headings:text-foreground
                       prose-p:text-muted-foreground prose-p:leading-relaxed
                       prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                       prose-li:text-muted-foreground prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          {/* Tags */}
          <div className="mt-16 pt-8 border-t border-border flex flex-wrap gap-2">
            <span className="text-sm font-bold text-foreground mr-2 py-2">Tags:</span>
            {["Health", post.category, "Lifestyle", "Tips"].map(tag => (
              <Link 
                key={tag} 
                href={`/articles?category=${post.category}`}
                className="px-4 py-2 bg-muted rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="bg-muted/30 py-20 border-t border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-3xl font-serif font-bold text-foreground">Keep Reading</h2>
            <Link href="/articles" className="text-primary font-medium hover:underline hidden sm:block">
              View all articles
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost, i) => (
              <motion.article 
                key={relatedPost.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Link href={`/article/${relatedPost.slug}`} className="block relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={relatedPost.image} 
                    alt={relatedPost.title} 
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-background/90 backdrop-blur text-[10px] uppercase tracking-wider font-bold text-primary rounded-full shadow-sm">
                      {relatedPost.category}
                    </span>
                  </div>
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    <Link href={`/article/${relatedPost.slug}`}>{relatedPost.title}</Link>
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground mt-auto">
                    <span>{relatedPost.date}</span>
                    <span className="mx-2">•</span>
                    <span>{relatedPost.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="rounded-full w-full" asChild>
              <Link href="/articles">View all articles</Link>
            </Button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
