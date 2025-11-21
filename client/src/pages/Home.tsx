import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    const elements = document.querySelectorAll(".fade-in-section");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url(/hero-image.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background z-[1]" />
        
        <div className="container relative z-10 text-center px-6 py-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
            Создай свою вселенную
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in-delay-1">
            Пошаговый план для волшебной нейрофотосессии
          </p>
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold animate-fade-in-delay-2"
            onClick={() => {
              document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Начать путешествие
          </Button>
        </div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-4xl">
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-primary/20">
            <p className="text-lg md:text-xl leading-relaxed mb-6">
              Привет! Вы когда-нибудь мечтали создавать уникальные, поражающие воображение фотографии, без камеры и аренды студии? Художественная нейрофотография - это ваш ключ к безграничному творчеству.
            </p>
            <p className="text-lg md:text-xl leading-relaxed mb-6">
              Этот чек-лист - ваш надёжный проводник. Он превратит сложный процесс в простые и понятные шаги. Мы пройдём путь от «белого листа» и окошка для ввода текста до готового произведения искусства. Берите его, действуйте и убедитесь, что магия создания миров теперь в ваших руках.
            </p>
            <p className="text-lg md:text-xl font-semibold text-primary">
              P.S. А в конце вас ждёт бонус - объяснение, почему нейрофотография стала настоящей революцией и как она помогает не только творить, но и зарабатывать!
            </p>
          </Card>
        </div>
      </section>

      {/* Step 1 */}
      <section className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
                <span className="text-primary font-bold text-lg">ШАГ 1</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🎯 Глубокий брейншторминг и цель
              </h2>
              <div className="space-y-4 text-lg">
                <p>
                  <strong className="text-primary">Задача:</strong> Определить, какую историю вы хотите рассказать.
                </p>
                <p>
                  <strong className="text-primary">Инструменты:</strong> Блокнот, доска для заметок (Miro, Notion), Pinterest для настроения и вдохновения.
                </p>
                <p>
                  <strong className="text-primary">Совет:</strong> Спросите себя: «Какие эмоции я хочу вызвать?» (Грусть, радость, тайна, покой). Это основа вашего промпта.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/brainstorm-image.jpg"
                alt="Brainstorming process"
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Step 2 */}
      <section className="py-20 md:py-32 bg-card/30 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/prompt-magic.jpg"
                alt="Prompt engineering magic"
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
                <span className="text-primary font-bold text-lg">ШАГ 2</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🧠 Разработка «магического» промпта
              </h2>
              <div className="space-y-4 text-lg">
                <p>
                  <strong className="text-primary">Задача:</strong> Составить детальное текстовое описание для нейросети.
                </p>
                <p>
                  <strong className="text-primary">Формула:</strong>
                </p>
                <div className="bg-muted/50 p-4 rounded-lg text-sm md:text-base">
                  [Photo type], [Subject + Action], [Environment], [Color Scheme], [Camera/Lens/Film], [Lightning], [Composition], [Additional Details]
                </div>
                <p>
                  <strong className="text-primary">Инструменты:</strong> ChatGPT для генерации идей, специализированные сервисы для промпт-инжиниринга.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3 */}
      <section className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
                <span className="text-primary font-bold text-lg">ШАГ 3</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ✍️ Выбор движка и его настройка
              </h2>
              <div className="space-y-4 text-lg">
                <p>
                  <strong className="text-primary">Задача:</strong> Подобрать правильный AI-инструмент под твою задачу.
                </p>
                <p>
                  <strong className="text-primary">Инструменты:</strong>
                </p>
                <ul className="space-y-2 ml-6 list-disc">
                  <li><strong>Midjourney:</strong> Король художественности и кинематографичности. Отлично подходит для проверки идей.</li>
                  <li><strong>Nano Banana:</strong> Работа с консистентным персонажем, который сохраняется узнаваемым из кадра в кадр.</li>
                  <li><strong>Seedream 4:</strong> Создаёт изображения в разрешении 4К, умеет работать с референсами.</li>
                </ul>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/prompt-magic.jpg"
                alt="AI tools selection"
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Step 4 */}
      <section className="py-20 md:py-32 bg-card/30 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/generation-process.jpg"
                alt="Generation process"
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
                <span className="text-primary font-bold text-lg">ШАГ 4</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🔄 Генерация и первичный отбор
              </h2>
              <div className="space-y-4 text-lg">
                <p>
                  <strong className="text-primary">Задача:</strong> Создать первую партию изображений и выбрать лучшие заготовки.
                </p>
                <p>
                  <strong className="text-primary">Что делать:</strong> Не стремитесь к идеалу с первой генерации! Ищите удачные позы, композицию и общее настроение.
                </p>
                <p>
                  <strong className="text-primary">Совет:</strong> Используйте в промпте с описанием персонажа фразу "uploaded person's photo", чтобы генеративная ИИ-модель получила текстовую привязку к реальному персонажу с референса.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 5 */}
      <section className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
                <span className="text-primary font-bold text-lg">ШАГ 5</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🎨 Пост-обработка и финальные штрихи
              </h2>
              <div className="space-y-4 text-lg">
                <p>
                  <strong className="text-primary">Задача:</strong> Довести изображение до совершенства, исправить артефакты.
                </p>
                <p>
                  <strong className="text-primary">Инструменты:</strong>
                </p>
                <ul className="space-y-2 ml-6 list-disc">
                  <li><strong>Photoshop / GIMP / Luminar Neo:</strong> Ретушь, цветокоррекция, удаление лишних элементов.</li>
                  <li><strong>Topaz Photo AI / Gigapixel:</strong> Увеличение разрешения и резкости.</li>
                  <li><strong>Inpaint-функции в нейросетях:</strong> Исправление мелких дефектов.</li>
                </ul>
                <p>
                  <strong className="text-primary">Совет:</strong> Это этап, где вы вкладываете свою душу. Не пренебрегайте им!
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/final-masterpiece.jpg"
                alt="Final masterpiece"
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Step 6 */}
      <section className="py-20 md:py-32 bg-card/30 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
              <span className="text-primary font-bold text-lg">ШАГ 6</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              💾 Финальное сохранение в правильном формате
            </h2>
          </div>
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm">
            <div className="space-y-4 text-lg">
              <p>
                <strong className="text-primary">Задача:</strong> Сохранить работу в максимальном качестве для разных целей.
              </p>
              <p>
                <strong className="text-primary">Что делать:</strong>
              </p>
              <ul className="space-y-2 ml-6 list-disc">
                <li>Для портфолио и печати: TIFF или PNG максимального разрешения.</li>
                <li>Для соцсетей: JPEG высокого качества.</li>
              </ul>
              <p>
                <strong className="text-primary">Совет:</strong> Всегда сохраняйте исходник до пост-обработки в отдельную папку.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Step 7 */}
      <section className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/20 rounded-full mb-6">
              <span className="text-primary font-bold text-lg">ШАГ 7</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              📢 Презентация миру
            </h2>
          </div>
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm">
            <div className="space-y-4 text-lg">
              <p>
                <strong className="text-primary">Задача:</strong> Эффектно показать свою работу аудитории.
              </p>
              <p>
                <strong className="text-primary">Инструменты:</strong> Социальные сети, Telegram-канал, личный блог или сайт.
              </p>
              <p>
                <strong className="text-primary">Совет:</strong> Расскажите историю создания! Покажите несколько вариантов из шага 4 и финальный результат. Это вовлекает аудиторию в ваш творческий процесс.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/30 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Почему художественная нейрофотография — это революция
            </h2>
            <p className="text-xl text-muted-foreground">
              Сравнение традиционной и нейрофотографии
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8 bg-muted/30">
              <h3 className="text-2xl font-bold mb-6 text-center">Обычная фотография</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-destructive text-xl">❌</span>
                  <span>Привязана к реальности: нужна локация, модель, свет, реквизит.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive text-xl">❌</span>
                  <span>Высокие затраты: аренда студии, оплата визажиста, модель, дорогая техника.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive text-xl">❌</span>
                  <span>Доступна не всем: Нужны навыки работы с камерой, светом, ретушью.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive text-xl">❌</span>
                  <span>Конкуренция на уровне исполнения.</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 bg-primary/10 border-primary/30">
              <h3 className="text-2xl font-bold mb-6 text-center text-primary">Художественная нейрофотография</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span><strong>Свобода от ограничений:</strong> Вы создаёте миры из головы. Нет границ, кроме вашего воображения.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span><strong>Экономия денег:</strong> вы создаёте бесконечные «съёмки» без бюджета на локации, модели и команду.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span><strong>Быстрый старт:</strong> Освоить базовый промпт-инжиниринг можно за несколько дней. Результат вдохновляет сразу.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span><strong>Конкуренция на уровне идей.</strong> Вы продаёте не технику, а уникальную историю и видение.</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Who Needs This */}
      <section className="py-20 md:py-32 fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Кому это нужно и как на этом зарабатывают?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 text-primary">Эксперты</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Зарабатывают на передаче знаний:</strong> Продажа курсов, мастер-майнд групп, индивидуальное менторство.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Создают личный бренд:</strong> Уникальный визуальный стиль, который привлекает клиентов и партнеров.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Продают авторские продукты:</strong> Услуги и товары с помощью красивого контент-маркетинга быстрее находят своих клиентов и покупателей.</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 text-primary">Практики</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Фотографы и дизайнеры:</strong> Создают уникальные портфолио, продают NFT-арты, предлагают клиентам невозможные в реальности концепты.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Арт-директора, маркетологи:</strong> Создают уникальный визуал для брендов без дорогих фотостоков и фотосъемок.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Авторы и блогеры:</strong> Создают обложки для книг, иллюстрации для постов, визуализацию своих идей.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-xl">•</span>
                  <span><strong>Люди из других профессий:</strong> Развивают креативное мышление, создают уникальные подарки, открывают новый источник дохода.</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-card/30 to-background fade-in-section opacity-0 transition-all duration-1000">
        <div className="container max-w-4xl">
          <Card className="p-8 md:p-12 bg-primary/10 border-primary/30 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Готовы превратить воображение в востребованный навык?
            </h2>
            <p className="text-lg md:text-xl mb-8 leading-relaxed">
              Записывайтесь на мой курс «Художественная нейрофотография с консистентным персонажем», где мы разберём каждый шаг из этого чек-листа на практике и создадим ваши первые работы для портфолио!
            </p>
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mb-6"
              onClick={() => window.open("https://t.me/neuropics_club/4715", "_blank")}
            >
              Узнать подробнее о курсе
            </Button>
            <p className="text-muted-foreground">
              Более подробная информация в Telegram-канале «Клуб Нейротворцов»
            </p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container text-center">
          <p className="text-lg mb-4">
            <strong className="text-primary">Владимир "ПовелИИтель" Толгский</strong>
          </p>
          <Button
            variant="outline"
            onClick={() => window.open("https://t.me/tolgsky", "_blank")}
          >
            Связаться в Telegram
          </Button>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }

        .animate-fade-in-delay-1 {
          opacity: 0;
          animation: fadeIn 1s ease-out 0.3s forwards;
        }

        .animate-fade-in-delay-2 {
          opacity: 0;
          animation: fadeIn 1s ease-out 0.6s forwards;
        }

        .fade-in-section.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        .fade-in-section {
          transform: translateY(50px);
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
