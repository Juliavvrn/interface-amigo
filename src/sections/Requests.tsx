import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

const TRACKS = [
  { key: 'uas', label: 'БАС' },
  { key: 'medtech', label: 'MedTech' },
] as const

type TrackKey = (typeof TRACKS)[number]['key']

const requests: Record<TrackKey, { t: string; d: string }[]> = {
  uas: [
    { t: 'Управление проектами в сфере БАС', d: 'Ведение проектов по разработке программных комплексов для гражданских беспилотных авиационных систем: постановка ТЗ, координация инженерных команд, контроль интеграций и приёмка результата.' },
    { t: 'Разработка ПО и работа с прошивками', d: 'Разработка и доработка программного обеспечения, адаптация программных компонентов и прошивок поддерживаемых платформ, работа с существующими экосистемами автопилотов и наземного ПО.' },
    { t: 'Программно-аппаратная совместимость', d: 'Проверка совместимости программных компонентов с оборудованием, подготовка технической документации и результатов тестирования.' },
    { t: 'Диагностика по бортовой телеметрии', d: 'Комплекс офлайн-анализа журналов автономных платформ: вибродиагностика, энергоаудит, качество связи и навигации, автоматическое определение первопричины отказа с формированием отчёта.' },
    { t: 'Интерфейсы управления (HMI)', d: 'Пульты оператора, наземные станции, визуализация потоковых сигналов с датчиков и дашборды мониторинга в реальном времени с минимальной когнитивной нагрузкой.' },
  ],
  medtech: [
    { t: 'Интеграция ИИ в медицинские процессы', d: 'Встраивание ИИ в медицинские процессы и информационные системы, проектирование архитектуры ИИ-решений для здравоохранения, выбор моделей, инструментов и вариантов развёртывания.' },
    { t: 'Медицинские данные для работы с ИИ', d: 'Подготовка и обработка медицинских данных, обезличивание, конфиденциальность и безопасность при передаче во внешние модели с восстановлением сведений в ответе.' },
    { t: 'Риски и врачебный контроль', d: 'Оценка ограничений ИИ, рисков ошибок и сценариев врачебного контроля с учётом регуляторных требований.' },
    { t: 'Разработка в MedTech', d: 'Сервисы для работы с медицинскими данными, диалоговые системы, клинический скрининг ментального здоровья, анализ медицинских сигналов и модули поддержки принятия врачебных решений.' },
    { t: 'Экспертная консультация', d: 'Технический разбор задачи с результатом в виде рекомендаций, архитектурной схемы, оценки решения или плана внедрения.' },
  ],
}

const bring = ['Краткое описание задачи и ограничений', 'Пример данных или логов (можно обезличенных)', 'Что считается результатом']
const notDo = ['Не занимаюсь обучением и дообучением собственных языковых моделей. Работаю с проверенными решениями и интегрирую их под задачу', 'Не поставляю типовые коробочные продукты. Каждый комплекс проектируется под конкретные требования', 'Не беру проекты без измеримого критерия результата']

export default function Requests() {
  const [track, setTrack] = useState<TrackKey>('uas')
  return (
    <section id="requests" className="px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <p className="font-mono2 text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">С чем приходят</p>
      <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">Типичные запросы</h2>

      <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2 font-mono2 text-[11px] uppercase tracking-[0.2em] md:text-xs" role="tablist" aria-label="Направление запросов">
        {TRACKS.map((f, i) => (
          <span key={f.key} className="flex items-baseline gap-3">
            {i > 0 && <span aria-hidden className="text-[#ece9e4]/30">/</span>}
            <button
              role="tab"
              aria-selected={track === f.key}
              onClick={() => setTrack(f.key)}
              className={`transition-colors duration-300 ${track === f.key ? 'text-[#ff4d00]' : 'text-[#ece9e4]/40 hover:text-[#ece9e4]'}`}
            >
              {f.label}
            </button>
          </span>
        ))}
      </div>

      <div key={track} className="mt-8 divide-y divide-[#ece9e4]/10 border-y border-[#ece9e4]/10">
        {requests[track].map((r, i) => (
          <motion.div
            key={r.t}
            className="grid gap-2 py-6 md:grid-cols-[80px_minmax(0,320px)_1fr] md:gap-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.05, ease }}
          >
            <span className="font-mono2 text-sm text-[#ff4d00]">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-lg font-semibold">{r.t}</h3>
            <p className="text-sm leading-relaxed text-[#ece9e4]/60">{r.d}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="border border-[#ff4d00]/40 p-6 md:p-8">
          <h3 className="font-display text-xl font-semibold">Первый разбор задачи</h3>
          <p className="mt-3 text-sm text-[#ece9e4]/60">Чтобы за одну встречу понять задачу, пришлите:</p>
          <ul className="mt-4 space-y-2 text-sm">
            {bring.map((b) => (
              <li key={b} className="flex gap-3"><span className="text-[#ff4d00]">→</span>{b}</li>
            ))}
          </ul>
          <a
            href="https://t.me/julianvrn"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="mt-6 inline-flex bg-[#ece9e4] px-6 py-4 text-sm font-semibold text-[#0a0a0a] transition-colors duration-300 hover:bg-[#ff4d00] hover:text-[#ece9e4]"
          >
            Запросить разбор
          </a>
        </div>
        <div className="border border-[#ece9e4]/10 p-6 md:p-8">
          <h3 className="font-display text-xl font-semibold">Чего я не делаю</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#ece9e4]/70">
            {notDo.map((n) => (
              <li key={n} className="flex gap-3"><span className="text-[#ece9e4]/40">×</span>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
