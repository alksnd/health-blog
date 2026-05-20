import { motion } from "framer-motion";
import { Link } from "wouter";
import { CATEGORIES } from "@/data/posts";
import { SEO } from "@/components/SEO";
import { AppLayout } from "@/components/layout/AppLayout";
import { Leaf, Scale, Dumbbell, Apple, Heart, ArrowRight } from "lucide-react";

export default function Categories() {
  
  const getIcon = (name: string) => {
    switch(name) {
      case 'Nutrition': return <Leaf className="w-10 h-10" />;
      case 'Weight Loss': return <Scale className="w-10 h-10" />;
      case 'Exercise': return <Dumbbell className="w-10 h-10" />;
      case 'Diet': return <Apple className="w-10 h-10" />;
      case 'Wellness': return <Heart className="w-10 h-10" />;
      default: return <Leaf className="w-10 h-10" />;
    }
  };

  return (
    <AppLayout>
      <SEO title="Categories | Health & Fitness Topics" />
      
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">Topics to explore</h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Whether you want to build strength, heal your relationship with food, or find inner peace, we have expert content for every step of your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link 
                href={`/articles?category=${cat.name.replace(' ', '+')}`}
                className="group flex flex-col h-full p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                  <ArrowRight className="text-primary w-6 h-6" />
                </div>
                
                <div className="h-20 w-20 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {getIcon(cat.name)}
                </div>
                
                <h2 className="text-2xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                  {cat.name}
                </h2>
                
                <p className="text-muted-foreground mb-6 flex-1">
                  {cat.description}
                </p>
                
                <div className="inline-flex items-center justify-center py-2 px-4 bg-muted rounded-full text-sm font-medium text-foreground mx-auto">
                  {cat.count} {cat.count === 1 ? 'Article' : 'Articles'}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
