import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Visite Nossa Loja
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Venha conhecer nossa variedade de produtos e receba atendimento personalizado
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="flex flex-col items-center p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <MapPin className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Localização</h3>

              <Button
                asChild
                size="sm"
                variant="hero"
                className="text-sm px-5 py-4"
              >
                <a
                  href="https://www.google.com/maps/place/Ra%C3%A7a+Agropecu%C3%A1ria/@-15.9542254,-48.0497671,17z/data=!3m1!4b1!4m6!3m5!1s0x935a31c394dc11ab:0xd0cb304fb19f4787!8m2!3d-15.9542254!4d-48.0497671!16s%2Fg%2F11w9nyl8xw?entry=ttu"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visite nossa Loja!
                </a>
              </Button>
            </div>
            
            <div className="flex flex-col items-center p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <Phone className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Telefone</h3>

              <Button
                asChild
                size="sm"
                variant="hero"
                className="text-sm px-5 py-4"
              >
                <a
                  href="https://api.whatsapp.com/send?phone=5561998831010"
                  target="_blank"
                  rel="noreferrer"
                >
                  Fale Conosco
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
