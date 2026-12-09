import { useState } from 'react'
import { motion } from 'framer-motion'
import { useI18n } from '@/i18n'

export default function Footer() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const email = 'juliavvrn@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="border-t border-[#ece9e4]/10 px-6 pb-8 pt-24 md:px-10 md:pt-36">
      <h2 id="contact-heading" className="sr-only">
        {t('Contact Julia Veresova', 'Контакты Юлии Вересовой')}
      </h2>
      <p className="font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">

        {t('Got a project?', 'Есть проект?')}
      </p>

      <motion.div
        className="mt-28 max-w-4xl md:mt-44"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-display text-[clamp(13px,2.9vw,30px)] font-medium leading-[1.05] tracking-tight text-[#ece9e4]">
          {t(
            'Open to Technical Product Owner roles (full-time / contract) and collaboration on targeted projects',
            'Открыта к предложениям на позицию Technical Product Owner (штат / контракт) и сотрудничеству над целевыми проектами'
          )}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            data-hover
            onClick={copyEmail}
            className="link-sweep inline-block text-left font-mono2 text-base uppercase tracking-[0.2em] text-[#ece9e4]/80 transition-colors duration-300 hover:text-[#ff4d00] md:text-lg"
          >
            {copied ? t('Copied', 'Скопировано') : email}
          </button>

          <a
            href="https://t.me/julianvrn"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            aria-label="Telegram"
            title="Telegram · @julianvrn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#ece9e4]/20 text-[#ece9e4]/60 transition-colors duration-300 hover:border-[#ff4d00]/60 hover:text-[#ff4d00]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21.9 4.4 18.9 18.8c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.25.25-.45.45-.9.45l.3-4.6 8.4-7.6c.35-.3-.1-.5-.55-.2L7.4 12.9l-4.5-1.4c-1-.3-1-1 .2-1.45l17.1-6.6c.8-.3 1.5.2 1.7 1.45Z" />
            </svg>
          </a>
        </div>
      </motion.div>

      <motion.div
        className="mt-20 max-w-4xl md:mt-24"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
          {t('Engagement Models', 'Форматы работы')}
        </p>

        <div className="mt-8 divide-y divide-[#ece9e4]/10 border-t border-[#ece9e4]/10">
          {[
            {
              title: 'Проектная разработка',
              desc: 'Разработка программного комплекса по согласованному ТЗ с фиксированным объёмом: архитектура, рабочая версия, тестирование и передача документированного кода.',
            },
            {
              title: 'Technical Product Owner\n(контракт / частичная занятость)',
              desc: 'Работа внутри вашей команды на длительный срок: продуктовые и технические решения, ТЗ для смежных инженеров, бэклог, приёмка.',
            },
            {
              title: 'Консалтинг\nи инженерные услуги',
              desc: 'Работаю с применением искусственного интеллекта в медицине и разрабатываю программное обеспечение для гражданских беспилотных систем. Каждый проект предварительно оценивается по техническим требованиям, доступной документации, оборудованию и условиям тестирования.',
              tracks: services,
            },
          ].map((item) => (
            <div key={item.title} className="grid gap-2 py-6 md:grid-cols-[minmax(0,320px)_1fr] md:gap-10">
              <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#ece9e4] transition-colors duration-300 md:pt-1 whitespace-pre-line">
                {item.title}
              </p>
              <div>
                <p className="text-sm leading-relaxed text-[#ece9e4]/55">{item.desc}</p>
                {'tracks' in item && item.tracks && (
                  <>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      {item.tracks.map((tr) => (
                        <div key={tr.label} className="border border-[#ece9e4]/10 p-5">
                          <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#ff4d00]">{tr.label}</p>
                          <h3 className="mt-2 font-display text-base font-semibold text-[#ece9e4]">{tr.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#ece9e4]/55">{tr.intro}</p>
                          <p className="mt-4 font-mono2 text-[10px] uppercase tracking-[0.2em] text-[#ece9e4]/40">{tr.listTitle}</p>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#ece9e4]/70">
                            {tr.items.map((x) => (
                              <li key={x} className="flex gap-3"><span className="text-[#ff4d00]">→</span>{x}</li>
                            ))}
                          </ul>
                          <p className="mt-4 text-sm leading-relaxed text-[#ece9e4]/70"><span className="text-[#ece9e4]">Формат.</span> {tr.format}</p>
                          <p className="mt-2 text-sm leading-relaxed text-[#ece9e4]/70"><span className="text-[#ece9e4]">Результат.</span> {tr.result}</p>
                        </div>
                      ))}
                    </div>
                    <a
                      href="https://t.me/julianvrn"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-hover
                      className="mt-6 inline-flex bg-[#ece9e4] px-6 py-4 text-sm font-semibold text-[#0a0a0a] transition-colors duration-300 hover:bg-[#ff4d00] hover:text-[#ece9e4]"
                    >
                      Обсудить задачу
                    </a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="mt-20 flex items-center justify-between border-t border-[#ece9e4]/10 pt-10 font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#ece9e4]/40">
        <span>© 2026 ЮЛИЯ ВЕРЕСОВА</span>
        <a
          href="#top"
          data-hover
          className="link-sweep"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          {t('Back to top ↑', 'Наверх ↑')}
        </a>
      </div>
    </footer>
  )
}

const services = [
  {
    label: 'MedTech',
    title: 'ИИ и медицинские данные',
    intro: 'Консультации для медицинских организаций, разработчиков медицинского ПО и технологических команд.',
    listTitle: 'С чем можно обратиться',
    items: [
      'Интеграция ИИ в медицинские процессы и информационные системы',
      'Проектирование архитектуры ИИ-решений для здравоохранения',
      'Подготовка и обработка медицинских данных для работы с ИИ',
      'Обезличивание, конфиденциальность и безопасность медицинских данных',
      'Выбор моделей, инструментов и вариантов развёртывания',
      'Оценка ограничений ИИ, рисков ошибок и сценариев врачебного контроля',
    ],
    format: 'Экспертная консультация и технический разбор задачи.',
    result: 'Технические рекомендации, архитектурная схема, оценка решения или план внедрения.',
  },
  {
    label: 'БАС',
    title: 'Разработка ПО и работа с прошивками',
    intro: 'Инженерная работа с программной частью гражданских беспилотных авиационных систем.',
    listTitle: 'Направления работы',
    items: [
      'Разработка и доработка программного обеспечения для гражданских БАС',
      'Адаптация программных компонентов и прошивок поддерживаемых платформ',
      'Проверка программно-аппаратной совместимости',
      'Работа с существующими экосистемами автопилотов и наземного ПО',
      'Подготовка технической документации и результатов тестирования',
    ],
    format: 'Инженерная разработка и работа над конкретным программным результатом.',
    result: 'Программный компонент, адаптированное решение, сборка или техническая документация в зависимости от задачи и согласованного объёма работ.',
  },
]
