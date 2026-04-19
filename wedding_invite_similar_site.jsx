import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Gift,
  GlassWater,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Users,
} from "lucide-react";

const wedding = {
  coupleLine: "Матвей & Камила",
  titleTop: "Дорогие родные и близкие!",
  intro:
    "Приглашаем вас разделить с нами радость особенного дня и стать частью нашей семейной истории.",
  dateISO: "2026-06-19T16:00:00",
  monthLabel: "июня 2026",
  displayDate: "19 июня 2026",
  weekday: "пятница",
  venue: 'Банкетный зал "Шампань"',
  address: "Брянск, Бежицкий район, улица 22-го съезда КПСС, 88",
  mapLink: "https://yandex.com/maps/-/CPCmIUpB",
  hostName: "Денис",
  hostVkLink: "https://vk.ru/denis_chekmarev",
  rsvpDeadline: "01.06.2026",
  telegramPhotosLink: "https://t.me/+HHALiFdj_P02NGJi",
  giftText:
    "Дорогие гости, лучшим подарком для нас будет ваш вклад в бюджет нашей молодой семьи. И мы будем очень рады, если вместо букетов каждый принесёт с собой по одному цветку — так вместе у нас получится один большой, тёплый и особенный букет, собранный с любовью.",
  dressCodeText:
    "Нам будет особенно приятно, если вы поддержите атмосферу торжества в элегантных нарядах в спокойной, благородной палитре.",
};

const schedule = [
  {
    time: "14:20",
    title: "Регистрация брака",
    text: "Вы станете свидетелями того, как мы скажем друг другу «да».",
  },
  {
    time: "16:30",
    title: "Сбор гостей и Welcome-зона",
    text: "Встречаемся, знакомимся и настраиваемся на душевный вечер.",
  },
  {
    time: "17:00",
    title: "Банкет",
    text: "Посмеёмся, повеселимся и сделаем этот вечер незабываемым.",
  },
  {
    time: "21:00",
    title: "Торт",
    text: "Сладкая традиция, которую мы не можем пройти стороной.",
  },
  {
    time: "22:00",
    title: "Завершение вечера",
    text: "Даже такой прекрасный день однажды должен подойти к концу.",
  },
];

const palette = [
  "#D1D9B4",
  "#B4B28C",
  "#6E6B3E",
  "#4C5735",
  "#E9D7BF",
  "#7D5434",
];

const childhoodPhotos = [
  {
    src: "data:image/jpeg;base64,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",
    alt: "Детская фотография невесты",
    bubble: "Интересно, кто будет мой муж, когда я вырасту?",
    align: "left",
  },
  {
    src: "data:image/jpeg;base64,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",
    alt: "Детская фотография жениха",
    bubble: "Им буду я!",
    align: "right",
  },
];

function Section({ eyebrow, title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_60px_rgba(80,50,30,0.08)] backdrop-blur"
    >
      {eyebrow ? (
        <div className="mb-2 text-[11px] uppercase tracking-[0.35em] text-stone-500">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-2xl font-semibold text-stone-800">{title}</h2>
      <div className="mt-4 text-[15px] leading-7 text-stone-700">{children}</div>
    </motion.section>
  );
}

function Countdown() {
  const target = useMemo(() => new Date(wedding.dateISO).getTime(), []);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const items = [
    [days, "дней"],
    [hours, "часов"],
    [minutes, "минут"],
    [seconds, "секунд"],
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map(([value, label]) => (
        <div
          key={label}
          className="rounded-3xl border border-white/70 bg-white/80 px-3 py-4 text-center shadow-sm"
        >
          <div className="text-2xl font-semibold text-stone-800">
            {String(value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-stone-500">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function CalendarPreview() {
  const days = [
    "Пн",
    "Вт",
    "Ср",
    "Чт",
    "Пт",
    "Сб",
    "Вс",
    ...Array.from({ length: 31 }, (_, i) => String(i + 1)),
  ];

  return (
    <div className="rounded-[2rem] border border-[#eadfd6] bg-[#fbf7f3] p-4 shadow-inner">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm uppercase tracking-[0.25em] text-stone-500">
          {wedding.monthLabel}
        </span>
        <Heart className="h-4 w-4 text-stone-500" />
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {days.slice(0, 7).map((d) => (
          <div key={d} className="py-1 text-stone-400">
            {d}
          </div>
        ))}
        {Array.from({ length: 1 }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: 31 }, (_, i) => {
          const day = i + 1;
          const active = day === 19;
          return (
            <div
              key={day}
              className={`rounded-2xl py-2 ${
                active
                  ? "bg-stone-800 text-white shadow-lg"
                  : "bg-white text-stone-700"
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RSVPForm() {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-100 text-stone-700">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm uppercase tracking-[0.25em] text-stone-500">
            RSVP
          </div>
          <div className="text-lg font-medium text-stone-800">
            Подтвердите присутствие до {wedding.rsvpDeadline}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSeTa-aOt9Enq7GkiXbnppbCjyzL2m6MtqXFyBq_rgbhUWHgeA/viewform?embedded=true"
          title="Google Form RSVP"
          width="100%"
          height="1180"
          frameBorder="0"
          marginHeight="0"
          marginWidth="0"
          className="block w-full"
        >
          Загрузка…
        </iframe>
      </div>

      <a
        href="https://forms.gle/hSHYp4fvcRa2YniWA"
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-800 px-4 py-3 text-sm text-white transition hover:opacity-95"
      >
        <Send className="h-4 w-4" />
        Заполнить форму в отдельном окне
      </a>
    </div>
  );
}

export default function WeddingInvitePage() {
  return (
    <div className="min-h-screen bg-[#f6efe9] text-stone-800">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.8),_transparent_38%),linear-gradient(180deg,#f6efe9_0%,#efe4db_100%)]" />
        <div className="absolute -left-16 top-10 h-52 w-52 rounded-full bg-white/40 blur-3xl" />
        <div className="absolute -right-10 top-20 h-44 w-44 rounded-full bg-[#d8c1af]/40 blur-3xl" />

        <main className="relative mx-auto flex max-w-md flex-col gap-5 px-4 py-6 sm:py-10">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-[2.5rem] border border-white/60 bg-white/60 p-4 shadow-[0_25px_70px_rgba(94,61,39,0.08)] backdrop-blur"
          >
            <div className="mb-4 text-center text-[11px] uppercase tracking-[0.35em] text-stone-500">
              Немного нашей истории
            </div>
            <div className="space-y-4">
              {childhoodPhotos.map((photo, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[#f8f2ec] p-2 shadow-sm"
                >
                  <div
                    className={`absolute top-3 z-10 max-w-[78%] rounded-[1.5rem] bg-white px-4 py-3 text-sm leading-6 text-stone-700 shadow-[0_10px_30px_rgba(90,60,40,0.12)] ${
                      photo.align === "left" ? "left-3" : "right-3"
                    }`}
                  >
                    {photo.bubble}
                    <span
                      className={`absolute top-full h-4 w-4 rotate-45 bg-white ${
                        photo.align === "left" ? "left-6 -mt-2" : "right-6 -mt-2"
                      }`}
                    />
                  </div>

                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-[280px] w-full rounded-[1.5rem] object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2.5rem] border border-white/60 bg-white/65 px-6 py-8 text-center shadow-[0_25px_70px_rgba(94,61,39,0.1)] backdrop-blur"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-stone-500">
              <Sparkles className="h-3.5 w-3.5" />
              Свадебное приглашение
            </div>

            <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-white/70 bg-[linear-gradient(135deg,#f7eee7,#e8d9cc)] shadow-inner">
              <Heart className="h-9 w-9 text-stone-700" />
            </div>

            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">{wedding.weekday}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-stone-900">
              {wedding.coupleLine}
            </h1>
            <p className="mt-4 text-base leading-7 text-stone-700">{wedding.titleTop}</p>
            <p className="mt-3 text-[15px] leading-7 text-stone-600">{wedding.intro}</p>

            <div className="mt-7 rounded-[2rem] border border-white/70 bg-white/75 p-4">
              <div className="text-[11px] uppercase tracking-[0.3em] text-stone-500">Дата</div>
              <div className="mt-2 text-2xl font-semibold">{wedding.displayDate}</div>
              <div className="mt-1 text-sm text-stone-500">Листайте вниз</div>
            </div>
          </motion.section>

          <Section eyebrow="Дата" title="Когда и где">
            <div className="space-y-5">
              <CalendarPreview />
              <div className="rounded-[1.75rem] border border-stone-200/70 bg-white px-4 py-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-100 text-stone-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-lg font-medium text-stone-800">{wedding.venue}</div>
                    <div className="mt-1 text-sm leading-6 text-stone-600">{wedding.address}</div>
                  </div>
                </div>
                <a
                  href={wedding.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-800 px-4 py-3 text-sm text-white transition hover:opacity-95"
                >
                  <MapPin className="h-4 w-4" />
                  Смотреть адрес на карте
                </a>
              </div>
            </div>
          </Section>

          <Section eyebrow="Тайминг" title="План дня">
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div key={item.time} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-800 text-sm font-medium text-white">
                      {item.time}
                    </div>
                    {index !== schedule.length - 1 ? (
                      <div className="mt-2 h-full w-px bg-stone-200" />
                    ) : null}
                  </div>
                  <div className="pb-6 pt-1">
                    <div className="text-lg font-medium text-stone-800">{item.title}</div>
                    <div className="mt-1 text-sm leading-6 text-stone-600">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section eyebrow="Dress code" title="Стиль торжества">
            <p>{wedding.dressCodeText}</p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {palette.map((color) => (
                <div key={color} className="space-y-2">
                  <div
                    className="h-20 rounded-[1.5rem] border border-white shadow-inner"
                    style={{ background: color }}
                  />
                  <div className="text-center text-xs uppercase tracking-[0.15em] text-stone-400">
                    {color}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section eyebrow="Подарки и цветы" title="Небольшие пожелания">
            <div className="flex items-start gap-3 rounded-[1.75rem] bg-white px-4 py-4">
              <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-100 text-stone-700">
                <Gift className="h-5 w-5" />
              </div>
              <p className="text-sm leading-7 text-stone-600">{wedding.giftText}</p>
            </div>
          </Section>

          <Section eyebrow="Контакты" title="Ведущий вечера">
            <div className="rounded-[1.75rem] bg-white p-4">
              <div className="text-xl font-medium text-stone-800">{wedding.hostName}</div>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Если вы хотите подготовить творческий подарок, сюрприз или выступление,
                пожалуйста, заранее напишите нашему ведущему. Он поможет всё аккуратно
                организовать и сохранить интригу этого вечера.
              </p>
              <a
                href={wedding.hostVkLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-800 px-4 py-3 text-sm text-white transition hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                Написать ведущему во ВКонтакте
              </a>
            </div>
          </Section>

          <Section eyebrow="До встречи" title="До свадьбы осталось">
            <Countdown />
          </Section>

          <Section eyebrow="Фото и видео" title="Поделимся моментами дня">
            <div className="rounded-[1.75rem] bg-white p-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-stone-100 text-stone-700">
                <GlassWater className="h-6 w-6" />
              </div>
              <p className="text-sm leading-7 text-stone-600">
                Мы создали Telegram-группу, куда можно будет добавлять фото и видео со
                свадьбы. Давайте сохраним этот день вместе.
              </p>
              <a
                href={wedding.telegramPhotosLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-stone-800 px-5 py-3 text-sm text-white"
              >
                <Send className="h-4 w-4" />
                Вступить в группу
              </a>
            </div>
          </Section>

          <RSVPForm />

          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-4 text-center text-sm text-stone-500"
          >
            <div className="mb-2 flex items-center justify-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {wedding.displayDate}
            </div>
            <div className="text-lg font-medium text-stone-800">С любовью, {wedding.coupleLine}</div>
            <div className="mt-2">Ждём вас!</div>
          </motion.footer>
        </main>
      </div>
    </div>
  );
}
