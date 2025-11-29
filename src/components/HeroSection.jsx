import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <div
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className=" space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            <span className="opacity-0 animate-fade-in">Hi,I'm </span>
            <span className="text-primary animate-fade-in-delay-1">
              {""}
              Ham
            </span>
            <span className="text-gradient ml-2 animate-fade-in-delay-2">
              {""}
              Makara
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-2-2xl opacity-0 animate-fade-in-delay-3">
            I am stellar web experiences with modern technologies. Specializing
            in frontend and backend development, I bring a unique blend of
            skills to create engaging and user-friendly web experiences.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#project" className="cosmic-button">
              View my Works
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 leading-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </div>
  );
}
