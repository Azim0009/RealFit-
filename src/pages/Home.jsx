import { Link } from "react-router-dom";
import { ArrowRight, Dumbbell, Flame, Zap, Trophy, Heart } from "lucide-react";
import ServiceCard from "../components/ServiceCard.jsx";
import heroImg from "../assets/hero.jpg";
import gymImg from "../assets/gym.jpg";
import poolImg from "../assets/pool.jpg";
import saunaImg from "../assets/sauna.jpg";
import trainingImg from "../assets/training.jpg";

const services = [
  { title: "Тренажёрный зал", description: "Более 1000 м² современного оборудования, свободные веса и профессиональные зоны для тренировок.", image: gymImg },
  { title: "Бассейн", description: "25-метровый подогреваемый бассейн с дорожками для плавания и зоной восстановления.", image: poolImg },
  { title: "Сауна и СПА", description: "Финская сауна, хаммам и холодные купели для полного восстановления организма.", image: saunaImg },
  { title: "Персональные тренировки", description: "Сертифицированные тренеры, индивидуальные программы и контроль результата.", image: trainingImg },
];

const stats = [
  { value: "10K+", label: "Активных клиентов" },
  { value: "24/7", label: "Открыто ежедневно" },
  { value: "50+", label: "Профессиональных тренеров" },
  { value: "15", label: "Лет опыта" },
];

const features = [
  { icon: Zap, title: "Работаем 24/7", desc: "Тренируйтесь в любое время, без ограничений." },
  { icon: Trophy, title: "Топ-тренеры", desc: "Профессионалы с опытом и международными сертификатами." },
  { icon: Heart, title: "Восстановление", desc: "Сауна, холодные купели и массаж для лучшего результата." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px]" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-glow-pulse" />
              Премиум фитнес-клуб
            </span>
            <h1 className="mt-6 text-6xl sm:text-7xl lg:text-8xl text-foreground">
              РАСКРОЙ<br />
              <span className="text-primary text-glow">СВОЮ СИЛУ</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              Тренируйся сильнее. Восстанавливайся быстрее. Стань лучшей версией себя уже сегодня.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary-dark shadow-glow hover:scale-105 transition-transform">
                Начни прямо сейчас <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center rounded-full border border-border bg-surface/50 px-8 py-4 text-sm font-bold uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-colors">
                О клубе
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl" aria-hidden />
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-primary/20">
              <img src={heroImg} alt="Тренировка в фитнес-клубе" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-border bg-background/70 backdrop-blur-md px-5 py-4">
                <div>
                  <div className="text-xs text-muted uppercase tracking-widest">Нам доверяют</div>
                  <div className="font-display text-2xl text-primary">10 000+ клиентов</div>
                </div>
                <Dumbbell className="text-primary" size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-5xl text-primary text-glow">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-primary">/ Услуги</span>
            <h2 className="mt-3 text-5xl lg:text-6xl">Всё, что нужно для <span className="text-primary">результата</span></h2>
          </div>
          <p className="max-w-md text-muted">
            Полный спектр услуг для тренировок, восстановления и достижения максимальной формы.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-surface/50 p-8 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-5">
                <f.icon size={22} />
              </div>
              <h3 className="font-display text-2xl mb-2">{f.title}</h3>
              <p className="text-muted text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-surface to-background p-12 lg:p-20 text-center">
          <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" aria-hidden />
          <div className="relative">
            <Flame className="mx-auto text-primary mb-4" size={40} />
            <h2 className="text-5xl lg:text-7xl">Готов к <span className="text-primary text-glow">трансформации?</span></h2>
            {/* <p className="mt-4 max-w-xl mx-auto text-muted">
              Первая неделя бесплатно. Без обязательств. Только результат.
            </p> */}
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 text-sm font-bold uppercase tracking-widest text-primary-dark shadow-glow-lg hover:scale-105 transition-transform">
              Запишись прямо сейчас <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}