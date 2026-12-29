const ITEMS = [
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "IA", href: "#ia" },
  { label: "Contato", href: "#contato" },
];

const Navigation = () => (
  <header className="on-cobalto sticky top-0 z-50 bg-cobalto text-white">
    <nav aria-label="Principal" className="wrap flex items-center justify-between gap-6 h-16">
      <a href="#inicio" className="hidden sm:block text-lg font-semibold">Lucas Sens</a>
      <ul className="flex flex-1 sm:flex-none justify-between gap-5 md:gap-9">
        {ITEMS.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="block py-3 hover:underline underline-offset-8 decoration-marca decoration-2">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Navigation;
