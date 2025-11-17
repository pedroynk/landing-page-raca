import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <img 
            src={logo} 
            alt="Raça Agropecuária" 
            className="w-32 h-32 mb-6 opacity-90"
          />
          <h3 className="text-2xl font-bold mb-2">Raça Agropecuária</h3>
          <p className="text-primary-foreground/80 mb-6 max-w-md">
            Cuidando do seu pet e da sua propriedade com qualidade e dedicação
          </p>
          <div className="border-t border-primary-foreground/20 pt-6 w-full max-w-2xl">
            <p className="text-primary-foreground/60 text-sm">
              © {new Date().getFullYear()} Raça Agropecuária. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
