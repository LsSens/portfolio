import { LINKS } from "@/config/links";

const HeroSection = () => (
  <section id="inicio" className="on-cobalto bg-cobalto text-white">
    <div className="wrap grid lg:grid-cols-12 gap-x-12 gap-y-12 items-end pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="lg:col-span-8">
        <h1 className="title-hero">Lucas Sens constrói o back-end de pagamentos, entregas e lojas</h1>
        <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-[56ch]">
          Sou desenvolvedor de software em Santos e hoje trabalho no Magalu Pay, com Go, Node.js e TypeScript. Pego
          o problema de ponta a ponta. Quando não sei algo, vou atrás e faço acontecer.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href="#projetos" className="button button-marca">Ver os projetos</a>
          <a href="#ia" className="link-light text-lg font-medium">Perguntar à minha IA</a>
        </div>
      </div>
      <div className="lg:col-span-4 order-first lg:order-none">
        <img
          src={LINKS.avatar}
          alt="Foto de Lucas Sens"
          width={640}
          height={640}
          className="w-28 h-28 sm:w-40 sm:h-40 lg:w-full lg:h-auto lg:aspect-[4/5] object-cover rounded-md"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
