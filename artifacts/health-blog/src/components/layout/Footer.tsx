import { Link } from "wouter";
import { Leaf, Twitter, Instagram, Facebook, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8 border-t border-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 inline-flex">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <Leaf className="h-6 w-6" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Health<span className="text-primary">&</span>Fitness
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm text-base mb-8 leading-relaxed">
              Your trusted companion on the journey to better health. We provide expert-backed insights on nutrition, wellness, and exercise to help you thrive.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 hover:bg-primary hover:text-white p-2 rounded-full transition-all">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="bg-white/10 hover:bg-primary hover:text-white p-2 rounded-full transition-all">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="bg-white/10 hover:bg-primary hover:text-white p-2 rounded-full transition-all">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-white">Categories</h3>
            <ul className="flex flex-col gap-4 text-muted-foreground">
              <li><Link href="/articles?category=Nutrition" className="hover:text-primary transition-colors">Nutrition</Link></li>
              <li><Link href="/articles?category=Weight+Loss" className="hover:text-primary transition-colors">Weight Loss</Link></li>
              <li><Link href="/articles?category=Exercise" className="hover:text-primary transition-colors">Exercise</Link></li>
              <li><Link href="/articles?category=Diet" className="hover:text-primary transition-colors">Diet</Link></li>
              <li><Link href="/articles?category=Wellness" className="hover:text-primary transition-colors">Wellness</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="flex flex-col gap-4 text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/articles" className="hover:text-primary transition-colors">All Articles</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Health & Fitness. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Made with</span>
            <HeartIcon className="h-4 w-4 text-destructive" />
            <span>for your wellbeing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function HeartIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
