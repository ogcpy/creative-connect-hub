import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Clients = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission will be connected to email later
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleTalentToggle = (talent: string) => {
    setFormData((prev) => ({
      ...prev,
      talentNeeded: prev.talentNeeded.includes(talent)
        ? prev.talentNeeded.filter((t) => t !== talent)
        : [...prev.talentNeeded, talent],
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="section-dark min-h-screen flex items-center justify-center pt-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto p-12 text-center bg-card border-primary/20">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Thank you</h2>
              <p className="text-muted-foreground text-lg">
                We have received your enquiry and will get back to you shortly.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Submit another enquiry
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
              Need performers for your next project
            </h1>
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

          {/* Enquiry Form */}
          <Card className="max-w-3xl mx-auto p-8 bg-card border-primary/20">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Client enquiry form</h2>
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
                <Label htmlFor="projectType" className="text-foreground">Type of project</Label>
                <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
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
                        checked={formData.talentNeeded.includes(talent)}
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
                  value={formData.dateTime}
                  onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="location" className="text-foreground">Location</Label>
                <Input
                  id="location"
                  placeholder="City or venue"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="budget" className="text-foreground">Estimated budget</Label>
                <Input
                  id="budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="details" className="text-foreground">Project details</Label>
                <Textarea
                  id="details"
                  placeholder="Tell us about the project, vibe and what you need"
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  required
                  className="mt-2 min-h-[150px]"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                Submit enquiry
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Clients;