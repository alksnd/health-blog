import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { AppLayout } from "@/components/layout/AppLayout";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <AppLayout>
      <SEO title="About Us | Health & Fitness" />
      
      {/* Hero */}
      <section className="bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
              Our mission is to make wellness accessible, scientific, and sustainable.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              We believe that true health isn't about restriction or punishing workouts. It's about finding harmony between mind, body, and the life you actually want to live.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">What we stand for</h2>
              
              <ul className="space-y-6">
                {[
                  { title: "Evidence-Based", desc: "No fads. No pseudo-science. Every claim we make is rooted in peer-reviewed research and clinical practice." },
                  { title: "Holistic Approach", desc: "You cannot out-train a bad diet, and you cannot out-diet a stressed mind. We treat the whole person." },
                  { title: "Sustainable Habits", desc: "If you can't do it for five years, don't do it for five days. We focus on habits that last a lifetime." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-serif mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-auto md:h-[600px]"
            >
              <img 
                src="/src/assets/images/hero.png" 
                alt="Our Studio" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Meet the Experts</h2>
            <p className="text-lg text-muted-foreground">Clinicians, coaches, and writers dedicated to your health.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Sarah Jenkins", role: "Clinical Nutritionist", initials: "SJ", bio: "Sarah specializes in female hormonal health and metabolic repair through whole-food nutrition." },
              { name: "Michael Chang", role: "Fitness Coach", initials: "MC", bio: "With 15 years of coaching experience, Michael focuses on functional strength and longevity." },
              { name: "Emma Davis", role: "Behavioral Psychologist", initials: "ED", bio: "Emma bridges the gap between knowing what to do and actually doing it, focusing on habit formation." }
            ].map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border text-center shadow-sm hover:shadow-lg transition-all"
              >
                <div className="h-24 w-24 mx-auto rounded-full bg-primary flex items-center justify-center text-3xl font-bold text-primary-foreground mb-6 shadow-inner">
                  {member.initials}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-4 uppercase tracking-wider">{member.role}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
