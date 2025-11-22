import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Sparkles, Network, Trophy } from "lucide-react";

const Index = () => {
  const [clientFormSubmitted, setClientFormSubmitted] = useState(false);
  const [creativeFormSubmitted, setCreativeFormSubmitted] = useState(false);
  const [contactFormSubmitted, setContactFormSubmitted] = useState(false);

  const [clientFormData, setClientFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    talentNeeded: [] as string[],
    dateTime: "",
    location: "",
    budget: "",
    details: "",
  });

  const [creativeFormData, setCreativeFormData] = useState({
    fullName: "",
    stageName: "",
    email: "",
    phone: "",
    whatYouDo: "",
    portfolioLink: "",
    experience: "",
  });

  const [contactFormData, setContactFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Client form submitted:", clientFormData);
    setClientFormSubmitted(true);
    setTimeout(() => setClientFormSubmitted(false), 5000);
  };

  const handleCreativeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creative form submitted:", creativeFormData);
    setCreativeFormSubmitted(true);
    setTimeout(() => setCreativeFormSubmitted(false), 5000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactFormData);
    setContactFormSubmitted(true);
    setTimeout(() => setContactFormSubmitted(false), 5000);
  };

  const handleTalentToggle = (talent: string) => {
    setClientFormData((prev) => ({
      ...prev,
      talentNeeded: prev.talentNeeded.includes(talent)
        ? prev.talentNeeded.filter((t) => t !== talent)
        : [...prev.talentNeeded, talent],
    }));
  };

  const scrollToClients = () => {
    const element = document.getElementById("clients");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToCreatives = () => {
    const element = document.getElementById("creatives");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="section-dark min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            London's creative network<br />in one place
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Book dancers, music artists and more for your event, shoot or show in a few clicks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={scrollToClients}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
            >
              Find Talent
            </Button>
            <button
              onClick={scrollToCreatives}
              className="text-primary hover:text-primary/80 transition-colors text-lg"
            >
              Join as a Creative →
            </button>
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
              <Button
                onClick={scrollToClients}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Request this talent
              </Button>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Music artists</h3>
              <p className="text-muted-foreground mb-6">
                Singers, rappers, musicians and performers
              </p>
              <Button
                onClick={scrollToClients}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Request this talent
              </Button>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Photographers</h3>
              <p className="text-muted-foreground mb-6">
                Event, portrait and creative photographers
              </p>
              <Button
                onClick={scrollToClients}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Request this talent
              </Button>
            </Card>

            <Card className="p-8 bg-card border-primary/20 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Videographers</h3>
              <p className="text-muted-foreground mb-6">
                Music videos, events and content creators
              </p>
              <Button
                onClick={scrollToClients}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Request this talent
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* About / How it works */}
      <section id="about" className="section-light py-20">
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

      {/* Clients Section */}
      <section id="clients" className="section-dark py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Need performers for your next project
            </h2>
            <p className="text-xl text-muted-foreground">
              Tell us what you are planning and we will match you with dancers, music artists or a full creative team from our network.
            </p>
          </div>

          {/* Three Step Layout */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
            <Card className="p-6 bg-card border-primary/20 text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Share the details</h3>
            </Card>

            <Card className="p-6 bg-card border-primary/20 text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">We match you with talent</h3>
            </Card>

            <Card className="p-6 bg-card border-primary/20 text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Confirm and lock in your date</h3>
            </Card>
          </div>

          {/* Client Enquiry Form */}
          <Card className="max-w-3xl mx-auto p-8 bg-card border-primary/20">
            {clientFormSubmitted ? (
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">Thank you</h3>
                <p className="text-muted-foreground text-lg">
                  We have received your enquiry and will get back to you shortly.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-8 text-foreground">Client enquiry form</h3>
                <form onSubmit={handleClientSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="client-fullName" className="text-foreground">Full name</Label>
                    <Input
                      id="client-fullName"
                      value={clientFormData.fullName}
                      onChange={(e) => setClientFormData({ ...clientFormData, fullName: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="client-email" className="text-foreground">Email address</Label>
                    <Input
                      id="client-email"
                      type="email"
                      value={clientFormData.email}
                      onChange={(e) => setClientFormData({ ...clientFormData, email: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="client-phone" className="text-foreground">Phone number</Label>
                    <Input
                      id="client-phone"
                      type="tel"
                      value={clientFormData.phone}
                      onChange={(e) => setClientFormData({ ...clientFormData, phone: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="projectType" className="text-foreground">Type of project</Label>
                    <Select value={clientFormData.projectType} onValueChange={(value) => setClientFormData({ ...clientFormData, projectType: value })}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="event">Event</SelectItem>
                        <SelectItem value="live-show">Live show</SelectItem>
                        <SelectItem value="music-video">Music video</SelectItem>
                        <SelectItem value="brand-campaign">Brand campaign</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-foreground mb-3 block">What talent do you need</Label>
                    <div className="space-y-3">
                      {["Dancers", "Music artists", "Photographers", "Videographers", "Other"].map((talent) => (
                        <div key={talent} className="flex items-center space-x-2">
                          <Checkbox
                            id={talent}
                            checked={clientFormData.talentNeeded.includes(talent)}
                            onCheckedChange={() => handleTalentToggle(talent)}
                          />
                          <Label htmlFor={talent} className="text-foreground cursor-pointer">
                            {talent}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="dateTime" className="text-foreground">Date and time of the project</Label>
                    <Input
                      id="dateTime"
                      value={clientFormData.dateTime}
                      onChange={(e) => setClientFormData({ ...clientFormData, dateTime: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location" className="text-foreground">Location</Label>
                    <Input
                      id="location"
                      placeholder="City or venue"
                      value={clientFormData.location}
                      onChange={(e) => setClientFormData({ ...clientFormData, location: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="budget" className="text-foreground">Estimated budget</Label>
                    <Input
                      id="budget"
                      value={clientFormData.budget}
                      onChange={(e) => setClientFormData({ ...clientFormData, budget: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="client-details" className="text-foreground">Project details</Label>
                    <Textarea
                      id="client-details"
                      placeholder="Tell us about the project, vibe and what you need"
                      value={clientFormData.details}
                      onChange={(e) => setClientFormData({ ...clientFormData, details: e.target.value })}
                      required
                      className="mt-2 min-h-[150px]"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                    Submit enquiry
                  </Button>
                </form>
              </>
            )}
          </Card>
        </div>
      </section>

      {/* Creatives Section */}
      <section id="creatives" className="section-light py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Join the WhatsYourArt creative network
            </h2>
            <p className="text-xl text-[hsl(var(--dark-bg)_/_0.7)] mb-12">
              We are building a roster of dancers and music artists in London. Apply below and we will review your work.
            </p>

            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <div className="flex flex-col items-center text-center">
                <Users className="w-12 h-12 text-primary mb-3" />
                <p className="text-[hsl(var(--dark-bg))]">Get seen by serious clients</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Sparkles className="w-12 h-12 text-primary mb-3" />
                <p className="text-[hsl(var(--dark-bg))]">Be part of a growing creative community</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Trophy className="w-12 h-12 text-primary mb-3" />
                <p className="text-[hsl(var(--dark-bg))]">Get called for projects that match your style</p>
              </div>
            </div>
          </div>

          {/* Creative Application Form */}
          <Card className="max-w-3xl mx-auto p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)]">
            {creativeFormSubmitted ? (
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">Thank you for applying</h3>
                <p className="text-[hsl(var(--dark-bg)_/_0.7)] text-lg">
                  We will review your work and get in touch if there is a fit for upcoming projects.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-8 text-[hsl(var(--dark-bg))]">Application form</h3>
                <form onSubmit={handleCreativeSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="creative-fullName" className="text-[hsl(var(--dark-bg))]">Full name</Label>
                    <Input
                      id="creative-fullName"
                      value={creativeFormData.fullName}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, fullName: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="stageName" className="text-[hsl(var(--dark-bg))]">Stage name (optional)</Label>
                    <Input
                      id="stageName"
                      value={creativeFormData.stageName}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, stageName: e.target.value })}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="creative-email" className="text-[hsl(var(--dark-bg))]">Email address</Label>
                    <Input
                      id="creative-email"
                      type="email"
                      value={creativeFormData.email}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, email: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="creative-phone" className="text-[hsl(var(--dark-bg))]">Phone number</Label>
                    <Input
                      id="creative-phone"
                      type="tel"
                      value={creativeFormData.phone}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, phone: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="whatYouDo" className="text-[hsl(var(--dark-bg))]">What do you do</Label>
                    <Select value={creativeFormData.whatYouDo} onValueChange={(value) => setCreativeFormData({ ...creativeFormData, whatYouDo: value })}>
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
                    <Label htmlFor="portfolioLink" className="text-[hsl(var(--dark-bg))]">Link to portfolio or work</Label>
                    <Input
                      id="portfolioLink"
                      type="url"
                      placeholder="Instagram, YouTube, website or link to your work"
                      value={creativeFormData.portfolioLink}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, portfolioLink: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience" className="text-[hsl(var(--dark-bg))]">Experience and highlights</Label>
                    <Textarea
                      id="experience"
                      placeholder="Tell us briefly about your experience, styles and key highlights."
                      value={creativeFormData.experience}
                      onChange={(e) => setCreativeFormData({ ...creativeFormData, experience: e.target.value })}
                      required
                      className="mt-2 min-h-[150px]"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                    Submit application
                  </Button>
                </form>
              </>
            )}
          </Card>
        </div>
      </section>

      {/* Launch and Events */}
      <section className="section-dark py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Launch and events</h2>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              We are launching WhatsYourArt with live performances, dancers, artists and a full creative experience in London.
              Keep an eye on our socials for dates, line up and updates.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-light py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let's talk
            </h2>
            <p className="text-xl text-[hsl(var(--dark-bg)_/_0.7)]">
              For general questions, collaborations or partnership ideas, drop us a message.
            </p>
          </div>

          {/* Contact Form */}
          <Card className="max-w-3xl mx-auto p-8 bg-white border-[hsl(var(--gold-accent)_/_0.2)]">
            {contactFormSubmitted ? (
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-4 text-[hsl(var(--dark-bg))]">Thank you for reaching out</h3>
                <p className="text-[hsl(var(--dark-bg)_/_0.7)] text-lg">
                  We will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="contact-fullName" className="text-[hsl(var(--dark-bg))]">Full name</Label>
                  <Input
                    id="contact-fullName"
                    value={contactFormData.fullName}
                    onChange={(e) => setContactFormData({ ...contactFormData, fullName: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-email" className="text-[hsl(var(--dark-bg))]">Email address</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={contactFormData.email}
                    onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-[hsl(var(--dark-bg))]">Subject</Label>
                  <Input
                    id="subject"
                    value={contactFormData.subject}
                    onChange={(e) => setContactFormData({ ...contactFormData, subject: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-[hsl(var(--dark-bg))]">Message</Label>
                  <Textarea
                    id="message"
                    value={contactFormData.message}
                    onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                    required
                    className="mt-2 min-h-[150px]"
                  />
                </div>

                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                  Send message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;