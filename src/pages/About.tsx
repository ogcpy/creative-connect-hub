import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Section 1 */}
      <section className="section-dark pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-12 text-center text-foreground">
              Built for London creatives
            </h1>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                WhatsYourArt was created to make it easier for clients to find real creative talent and for performers to get booked.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Instead of chasing contacts, WhatsYourArt becomes the bridge between events, brands and the creatives who bring them to life.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From dancers filling stages to artists owning the mic, the focus is on entertainment and performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - How it works */}
      <section className="section-light py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)]">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">Clients enquire for talent</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                Clients submit their project details and requirements through our simple enquiry form.
              </p>
            </Card>

            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)]">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">WhatsYourArt matches briefs to the right dancers or artists</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                We review the requirements and connect clients with the perfect talent from our network.
              </p>
            </Card>

            <Card className="p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)]">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">Creatives get booked and paid for real work</h3>
              <p className="text-[hsl(var(--dark-bg)_/_0.7)]">
                Our creatives receive opportunities that match their style and get compensated fairly for their work.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;