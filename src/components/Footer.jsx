import { Link } from "react-router-dom";
import { Instagram, Phone, MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center font-display text-primary-dark text-lg">
              R
            </div>
            <span className="font-display text-2xl tracking-wider">
              REAL<span className="text-primary">FIT</span>
            </span>
          </div>
          <p className="text-muted max-w-sm">
            Премиальный фитнес-клуб, где интенсивные тренировки сочетаются с качественным восстановлением. Открыто 24/7 для наших клиентов.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-primary">Навигация</h4>
          <ul className="space-y-2 text-muted">
            <li><Link to="/" className="hover:text-primary transition-colors">Главная</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">О зале</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Контакты</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-primary">Связь</h4>
          <ul className="space-y-3 text-muted text-sm">
            <li className="flex items-center gap-2"><Phone size={14} /> 992 550 54 22 22</li>
            <li className="flex items-center gap-2"><Instagram size={14} /> @realfit.tj</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Душанбе</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} Realfit. Стань сильнее.
      </div>
    </footer>
  );
}