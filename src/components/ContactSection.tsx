import { useState } from "react";
import { LINKS } from "@/config/links";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const ContactSection = () => {
  const [form, setForm] = useState(EMPTY);

  const field = (key: keyof typeof EMPTY) => ({
    id: `contato-${key}`,
    name: key,
    value: form[key],
    required: true,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value })),
    className: "field mt-2",
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = `Olá, sou ${form.name}, email: ${form.email}\n\n${form.subject}\n${form.message}`;
    window.open(`https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="contato" className="section">
      <div className="wrap grid lg:grid-cols-12 gap-x-12 gap-y-14">
        <div className="lg:col-span-5">
          <h2 className="title-section">Vamos conversar</h2>
          <p className="lead mt-5">Estou aberto a falar sobre oportunidades e projetos.</p>
          <ul className="mt-8 space-y-3 text-lg">
            <li><a className="link font-medium break-all" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
            <li>
              <a className="link font-medium" href={`https://wa.me/${LINKS.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                WhatsApp {LINKS.whatsappLabel}
              </a>
            </li>
            <li><a className="link font-medium" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link font-medium" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contato-name" className="font-medium">Nome</label>
            <input type="text" autoComplete="name" {...field("name")} />
          </div>
          <div>
            <label htmlFor="contato-email" className="font-medium">E-mail</label>
            <input type="email" autoComplete="email" {...field("email")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contato-subject" className="font-medium">Assunto</label>
            <input type="text" {...field("subject")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contato-message" className="font-medium">Mensagem</label>
            <textarea rows={5} {...field("message")} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="button button-cobalto">Continuar no WhatsApp</button>
            <p className="mt-3 text-tinta-suave">O WhatsApp abre com a mensagem pronta para você enviar.</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
