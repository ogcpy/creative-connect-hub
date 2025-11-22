import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Sparkles, Network } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-dark min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            London's creative network<br />in one place
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Book dancers, music artists and more for your event, shoot or show in a few clicks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/clients">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8">
                Find Talent
              </Button>
            </Link>
            <Link to="/creatives" className="text-primary hover:text-primary/80 transition-colors text-lg">
              Join as a Creative →
            </Link>
          </div>
        </div>
      </section>

      {/* What is WhatsYourArt */}
      <section className="section-light py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What is WhatsYourArt</h2>
            <p className="text-lg md:text-xl leading-relaxed">
              WhatsYourArt connects London's entertainment scene.
              If you need dancers, music artists or a full creative team, this is where you start.
              Tell us what you are planning and we match you with the right talent from our network.
            </p>
          </div>
        </div>
      </section>

      {/* Three Columns */}
      <section className="section-light py-20 border-t border-[hsl(var(--dark-bg)_/_0.1)]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)] hover:border-primary transition-colors">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">For clients</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                From clubs and stages to brand activations and music videos, we help you find the right performers fast.
              </p>
            </Card>

            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)] hover:border-primary transition-colors">
              <Sparkles className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">For creatives</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                If you are a dancer or music artist in London, join the WhatsYourArt network and get in front of real bookings.
              </p>
            </Card>

            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)] hover:border-primary transition-colors">
              <Network className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">The network</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                We are building a trusted community of performers, storytellers and entertainers across the city.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Talent Categories */}
      <section className="section-dark py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Talent categories
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Dancers</h3>
              <p className="text-muted-foreground mb-6">
                Professional dancers across all styles and genres
              </p>
              <Link to="/clients">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Request this talent
                </Button>
              </Link>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Music artists</h3>
              <p className="text-muted-foreground mb-6">
                Singers, rappers, musicians and performers
              </p>
              <Link to="/clients">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Request this talent
                </Button>
              </Link>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Photographers</h3>
              <p className="text-muted-foreground mb-6">
                Event, portrait and creative photographers
              </p>
              <Link to="/clients">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Request this talent
                </Button>
              </Link>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Videographers</h3>
              <p className="text-muted-foreground mb-6">
                Music videos, events and content creators
              </p>
              <Link to="/clients">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Request this talent
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Launch and Events */}
      <section className="section-light py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Launch and events</h2>
            <p className="text-lg md:text-xl leading-relaxed">
              We are launching WhatsYourArt with live performances, dancers, artists and a full creative experience in London.
              Keep an eye on our socials for dates, line up and updates.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;