import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Users, Trophy } from "lucide-react";

const Creatives = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    stageName: "",
    email: "",
    phone: "",
    whatYouDo: "",
    portfolioLink: "",
    experience: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission will be connected to email later
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="section-dark min-h-screen flex items-center justify-center pt-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto p-12 text-center bg-card border-primary/20">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Thank you for applying</h2>
              <p className="text-muted-foreground text-lg">
                We will review your work and get in touch if there is a fit for upcoming projects.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Submit another application
              </Button>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Intro Section */}
      <section className="section-dark pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Join the WhatsYourArt creative network
            </h1>
            <p className="text-xl text-muted-foreground mb-12">
              We are building a roster of dancers and music artists in London. Apply below and we will review your work.
            </p>

            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <div className="flex flex-col items-center text-center">
                <Users className="w-12 h-12 text-primary mb-3" />
                <p className="text-foreground">Get seen by serious clients</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Sparkles className="w-12 h-12 text-primary mb-3" />
                <p className="text-foreground">Be part of a growing creative community</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Trophy className="w-12 h-12 text-primary mb-3" />
                <p className="text-foreground">Get called for projects that match your style</p>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <Card className="max-w-3xl mx-auto p-8 bg-card border-primary/20">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Application form</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="fullName" className="text-foreground">Full name</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="stageName" className="text-foreground">Stage name (optional)</Label>
                <Input
                  id="stageName"
                  value={formData.stageName}
                  onChange={(e) => setFormData({ ...formData, stageName: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground">Phone number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="whatYouDo" className="text-foreground">What do you do</Label>
                <Select value={formData.whatYouDo} onValueChange={(value) => setFormData({ ...formData, whatYouDo: value })}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select your discipline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dancer">Dancer</SelectItem>
                    <SelectItem value="music-artist">Music artist</SelectItem>
                    <SelectItem value="photographer">Photographer</SelectItem>
                    <SelectItem value="videographer">Videographer</SelectItem>
                    <SelectItem value="multiple">Multiple disciplines</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="portfolioLink" className="text-foreground">Link to portfolio or work</Label>
                <Input
                  id="portfolioLink"
                  type="url"
                  placeholder="Instagram, YouTube, website or link to your work"
                  value={formData.portfolioLink}
                  onChange={(e) => setFormData({ ...formData, portfolioLink: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="experience" className="text-foreground">Experience and highlights</Label>
                <Textarea
                  id="experience"
                  placeholder="Tell us briefly about your experience, styles and key highlights."
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                  className="mt-2 min-h-[150px]"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                Submit application
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Creatives;