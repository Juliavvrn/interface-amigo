import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { useI18n } from '@/i18n'
import bookCover from '@/assets/book_cover.png.asset.json'
import bookPdf from '@/assets/veresova-dialogovyy-ii-v-zdravookhranenii.pdf.asset.json'

const papers = [
  {
    title: 'Манипулятивные приемы удержания внимания в генеративных интерфейсах',
    year: '2026',
    url: 'https://apni.ru/article/16061-manipulyativnye-priemy-uderzhaniya-vnimaniya-v-generativnyh-interfejsah',
  },
  {
    title: 'Технические и нормативные барьеры на пути к полностью автономному искусственному интеллекту',
    year: '2026',
    url: 'https://www.internauka.org/journal/science/internauka/445',
  },
  {
    title: 'Когнитивные искажения в инфляционных и дефляционных суждениях о больших языковых моделях',
    year: '2025',
    url: 'https://apni.ru/article/12593-kognitivnye-iskazheniya-v-inflyacionnyh-i-deflyacionnyh-suzhdeniyah-o-bolshih-yazykovyh-modelyah',
  },
  {
    title: 'Ethical Paradoxes in the Design of Digital Personalities',
    year: '2025',
    url: 'https://zenodo.org/records/16423061',
  },
]

export default function Awards() {
  const { t } = useI18n()

  return (
    <section id="research" className="px-6 py-28 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
        <div>
          <p className="mb-6 font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
            Научная деятельность
          </p>
          {(
            'Моя научно-исследовательская деятельность сосредоточена на взаимодействии человека и ИИ. Я изучаю, как люди оценивают возможности нейросетей и как интерфейсы влияют на их решения, а также какие технические, правовые и этические условия нужны для безопасного применения автономных систем.'
          ).split('\n').map((paragraph, i) => (
            <p
              key={i}
              className={`max-w-xl font-display font-semibold leading-[1.15] tracking-tight text-[#ece9e4]/60 ${i === 0 ? 'text-lg md:text-2xl' : 'mt-8 text-base md:text-xl'}`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <div className="border-t border-[#ece9e4]/15">
            {papers.map((p, i) => (
              <motion.div
                key={p.url}
                data-hover
                className="group grid min-h-24 grid-cols-[1fr_auto] items-baseline gap-4 border-b border-[#ece9e4]/15 py-6 transition-colors duration-500 hover:bg-[#ece9e4]/5 md:px-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  className="font-display text-base font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-3 group-hover:text-[#ff4d00] md:text-lg"
                >
                  {p.title}
                </a>
                <span className="font-mono2 text-[11px] tracking-[0.2em] text-[#ff4d00]">
                  {p.year}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-[#ece9e4]/15 pt-12 md:mt-28 md:pt-16">
        <p className="mb-6 font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
          MedTech · книга
        </p>
        <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div className="flex flex-col">
            <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-tight md:text-4xl">
              Я написала кое-что!
            </h2>
            <div className="relative mt-6 h-72 md:h-auto md:min-h-0 md:flex-1">
              <img
                src={bookCover.url}
                alt="Обложка книги «Диалоговый искусственный интеллект в здравоохранении»"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain object-left"
              />
            </div>
          </div>

          <div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#ece9e4]/70 md:text-base">
              Книга «Диалоговый искусственный интеллект в здравоохранении: инженерные решения и
              правовое регулирование» выходит в издательстве «Директ-Медиа». Это
              практическое руководство по проектированию, безопасной эксплуатации и правовому
              сопровождению диалоговых систем ИИ в медицине, психологической поддержке и клиентском
              сервисе. В книге разобраны инженерная архитектура (инференс, память агента, защитные
              фильтры, дообучение и выравнивание моделей), протоколы эскалации диалога живому
              специалисту и правовой контур РФ — 152-ФЗ, 323-ФЗ, регулирование медицинских изделий и
              телемедицины, 243-ФЗ. Приведены архитектурные схемы, фрагменты кода, сравнительные
              таблицы затрат и регуляторных требований.
            </p>

            <a
              href={bookPdf.url}
              download="Вересова_Диалоговый_искусственный_интеллект_в_здравоохранении.pdf"
              data-hover
              className="mt-8 inline-flex items-center gap-3 border border-[#ece9e4]/20 px-6 py-4 font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ece9e4] transition-colors duration-500 hover:border-[#ff4d00] hover:text-[#ff4d00]"
            >
              <Download aria-hidden="true" className="size-4" />
              {t('Download book PDF', 'Скачать книгу в PDF')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
