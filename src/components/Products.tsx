import { Package, Bone, Pill, Syringe, Shirt, Flower } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    icon: Package,
    title: "Rações",
    description: "Alimentos balanceados para todas as idades e portes",
  },
  {
    icon: Bone,
    title: "Petiscos",
    description: "Guloseimas saborosas e saudáveis para seu pet",
  },
  {
    icon: Pill,
    title: "Medicamentos",
    description: "Produtos veterinários de qualidade garantida",
  },
  {
    icon: Syringe,
    title: "Vacinas",
    description: "Imunização completa para proteção do seu animal",
  },
  {
    icon: Shirt,
    title: "Acessórios",
    description: "Coleiras, camas, brinquedos e muito mais",
  },
  {
    icon: Flower,
    title: "Jardinagem",
    description: "Tudo para seu jardim e horta prosperar",
  },
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Produtos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Qualidade e variedade para cuidar do que você mais ama
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <Card 
              key={index}
              className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <product.icon className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {product.title}
                </h3>
                <p className="text-muted-foreground">
                  {product.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
