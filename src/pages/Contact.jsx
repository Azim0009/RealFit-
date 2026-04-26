import { useState } from "react";
import { Phone, MessageCircle, Instagram, MapPin, Mail, Send } from "lucide-react";

const PHONE_CALL = "+992550542222";
const PHONE_DISPLAY = "+992 550 54 22 22";
const WHATSAPP = "992900000000";
const INSTAGRAM = "realfit.tj";

const channels = [
  { icon: Phone, title: "Позвонить", value: PHONE_DISPLAY, href: `tel:${PHONE_CALL}` },
  { icon: Instagram, title: "Instagram", value: `@${INSTAGRAM}`, href: `https://www.instagram.com/realfit.tj/` },
  { icon: MapPin, title: "Адрес", value: "Ispechak 2, M14, Dushanbe, Tajikistan", href: "https://www.google.com/maps/place/RealFit/@38.5892917,68.7264498,17z/data=!4m6!3m5!1s0x38b5d3b9066185bd:0x31287542e7e45b9b!8m2!3d38.5892917!4d68.7290247!16s%2Fg%2F11tfbf1lyw?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">/ Контакты</span>
          <h1 className="mt-4 text-6xl lg:text-8xl">
            Обсудим <span className="text-primary text-glow">тренировки</span>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-lg text-muted">
            Есть вопросы? Хочешь пробную тренировку? Выбери удобный способ — мы быстро ответим.
          </p>
        </div>
      </section>

     <section className="mt-10 mx-auto max-w-7xl px-6 lg:px-10 pb-12">
  <div className="flex flex-wrap justify-center gap-6">
    {channels.map((c) => (
      <a
        key={c.title}
        href={c.href}
        target={c.href.startsWith("http") ? "_blank" : undefined}
        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="group flex flex-col gap-3 w-full sm:w-[260px]
                   rounded-2xl border border-border bg-surface/50 p-6
                   hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
      >
        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary
                        group-hover:bg-primary group-hover:text-primary-dark transition-colors">
          <c.icon size={20} />
        </div>

        <div className="flex flex-col gap-1">
          <div className="text-xs uppercase tracking-widest text-muted">
            {c.title}
          </div>
          <div className="font-semibold text-foreground group-hover:text-primary transition-colors break-words">
            {c.value}
          </div>
        </div>
      </a>
    ))}
  </div>
</section>
{/* 
      <section className="mx-auto max-w-3xl px-6 lg:px-10 pb-24">
        <div className="rounded-3xl border border-border bg-surface/40 p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-2">
            <Mail className="text-primary" size={20} />
            <span className="text-xs uppercase tracking-widest text-primary">Отправить сообщение</span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-8">Напишите нам</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-muted mb-2">Имя</label>
                <input id="name" name="name" required className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors" placeholder="Ваше имя" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-muted mb-2">Email</label>
                <input id="email" name="email" type="email" required className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors" placeholder="you@email.com" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-muted mb-2">Тема</label>
              <input id="subject" name="subject" className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors" placeholder="Пробная тренировка" />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-widest text-muted mb-2">Сообщение</label>
              <textarea id="message" name="message" rows={5} required className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors resize-none" placeholder="Напишите, что вас интересует..." />
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary-dark shadow-glow hover:scale-[1.02] transition-transform">
              {submitted ? "Отправлено ✓" : "Отправить"}
              {!submitted && <Send size={16} />}
            </button>

            {submitted && (
              <p className="text-center text-primary text-sm animate-fade-in">
                Спасибо! Мы свяжемся с вами в течение 24 часов.
              </p>
            )}
          </form>
        </div>
      </section> */}
    </>
  );
}