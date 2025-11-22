import { Instagram, Music } from "lucide-react";

const Footer = () => {
  return (
    <footer className="section-dark border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground mb-2">WhatsYourArt</h3>
            <p className="text-muted-foreground">London's creative network in one place</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <a 
              href="mailto:hello@whastyour.art" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              hello@whastyour.art
            </a>
            
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="TikTok"
              >
                <Music size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;