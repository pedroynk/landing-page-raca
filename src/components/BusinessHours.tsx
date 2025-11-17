import { Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const schedule = [
  { days: "Segunda a Sexta", hours: "08h às 19h30" },
  { days: "Sábado", hours: "08h às 18h" },
  { days: "Domingo", hours: "09h às 13h" },
];

const BusinessHours = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Clock className="w-16 h-16 mx-auto mb-6 text-accent" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Horário de Funcionamento
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Estamos aqui para atender você e seu pet
            </p>
          </div>
          
          <Card className="bg-card/95 backdrop-blur border-2 border-accent/20">
            <CardContent className="p-8">
              <div className="space-y-6">
                {schedule.map((item, index) => (
                  <div 
                    key={index}
                    className="flex flex-col sm:flex-row justify-between items-center p-6 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300"
                  >
                    <span className="text-xl font-semibold text-foreground mb-2 sm:mb-0">
                      {item.days}
                    </span>
                    <span className="text-2xl font-bold text-secondary">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BusinessHours;
