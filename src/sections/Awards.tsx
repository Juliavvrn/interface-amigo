import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowDown, Download } from 'lucide-react'
import { useI18n } from '@/i18n'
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
  const [startIndex, setStartIndex] = useState(0)
  const visiblePapers = papers.slice(startIndex, startIndex + 4)
  const canGoBack = startIndex > 0
  const canGoForward = startIndex < papers.length - 4

  return (
    <section id="research" className="px-6 py-28 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
        <div>
          <p className="mb-6 font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
            Научная деятельность
          </p>
          {(
            'Мои исследования посвящены доверию человека к автономной системе и рискам ошибок в её работе.\nТемы публикаций: когнитивные искажения при оценке возможностей больших языковых моделей, манипулятивные механики удержания внимания в генеративных интерфейсах, технические и нормативные барьеры полной автономности ИИ, этические парадоксы проектирования цифровых персонажей.'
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
            <AnimatePresence mode="popLayout" initial={false}>
              {visiblePapers.map((p, i) => (
                <motion.div
                  key={p.url}
                  data-hover
                  className="group grid min-h-24 grid-cols-[1fr_auto] items-baseline gap-4 border-b border-[#ece9e4]/15 py-6 transition-colors duration-500 hover:bg-[#ece9e4]/5 md:px-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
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
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-col items-end gap-2">
            <button
              type="button"
              aria-label={t('Next publications', 'Следующие публикации')}
              title={t('Next publications', 'Следующие публикации')}
              disabled={!canGoForward}
              onClick={() => setStartIndex((current) => Math.min(papers.length - 4, current + 1))}
              data-hover
              className="flex size-11 items-center justify-center border border-[#ece9e4]/20 text-[#ece9e4] transition-colors hover:border-[#ff4d00] hover:text-[#ff4d00] disabled:pointer-events-none disabled:opacity-25"
            >
              <ArrowDown aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label={t('Previous publications', 'Предыдущие публикации')}
              title={t('Previous publications', 'Предыдущие публикации')}
              disabled={!canGoBack}
              onClick={() => setStartIndex((current) => Math.max(0, current - 1))}
              data-hover
              className="flex size-11 items-center justify-center border border-[#ece9e4]/20 text-[#ece9e4] transition-colors hover:border-[#ff4d00] hover:text-[#ff4d00] disabled:pointer-events-none disabled:opacity-25"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-[#ece9e4]/15 pt-12 md:mt-28 md:pt-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <p className="mb-6 font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
              Книга
            </p>
            <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-tight md:text-4xl">
              Я написала кое-что!
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#ece9e4]/70 md:text-base">
              Книга «Диалоговый искусственный интеллект в здравоохранении: инженерные решения и
              правовое регулирование» выходит в издательстве «Директ-Медиа» в декабре 2026. Это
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
