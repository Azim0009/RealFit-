import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import gymImg from "../assets/gym.jpg";

const values = [
  "Тренируйся каждый день без оправданий",
  "Восстановление — это дисциплина, а не награда",
  "Сообщество важнее эго",
  "Качество в каждой детали",
  "Выходи за пределы комфорта",
  "Результаты, которые можно измерить",
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 text-center relative">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            / О нас
          </span>
          <h1 className="mt-4 text-6xl lg:text-8xl">
            Создан для тех, кто любит
            <span className="text-primary text-glow text-[25px]">
              ▪️Фитнес ▪️Кроссфит ▪️Бассейн ▪️Персональные и групповые
              тренировки
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted">
            REALFIT был создан с одной идеей: фитнес-клуб должен соответствовать
            амбициям своих клиентов. Только лучшее оборудование, сильное
            окружение и результат каждый день.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border">
          <img
            src={gymImg}
            alt="Внутри фитнес-клуба"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </div>
        <div>
          <h2 className="text-5xl lg:text-6xl mb-6">
            Больше чем зал —{" "}
            <span className="text-primary">это стиль жизни</span>
          </h2>
          <p className="text-muted mb-4">
            С дня открытия зала мы создаём сообщество людей, которые решили взять под
            контроль своё тело и здоровье. Наш зал объединяет профессиональное
            оборудование и зоны восстановления в одном пространстве.
          </p>
          <p className="text-muted mb-8">
            Открыты каждый день с 07:00 до 23:00, мы предлагаем гибкие абонементы и персональные тренировки
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary-dark shadow-glow hover:scale-105 transition-transform"
          >
            Посетить зал <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="rounded-3xl border border-border bg-surface/40 p-10 lg:p-16">
          <h2 className="text-4xl lg:text-5xl mb-10">
            Наш <span className="text-primary">кодекс</span>
          </h2>
          <ul className="grid sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <li key={v} className="flex items-start gap-3 text-foreground">
                <CheckCircle2
                  className="text-primary flex-shrink-0 mt-0.5"
                  size={20}
                />
                <span className="text-base">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
