import React, { useState } from 'react';
import { 
  Settings, 
  Cpu, 
  Database, 
  Zap, 
  ArrowRight,
  CheckCircle2, 
  ShieldAlert, 
  Layout, 
  Briefcase, 
  BarChart3,
  Search,
  Scale,
  CloudLightning
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('process');

  const stats = [
    { label: 'Трафик через агента', value: '36%' },
    { label: 'Точность выбора SOP', value: '91.1%' },
    { label: 'Прирост к базовым LLM', value: '+14%' },
  ];

  const industryUseCases = [
    { 
      title: 'IT-операции (AIOps)', 
      impact: 'Время устранения: 2ч → 85с', 
      desc: 'Автоматический анализ логов и корреляция событий.',
      icon: <CloudLightning className="w-5 h-5" /> 
    },
    { 
      title: 'Юриспруденция и Финансы', 
      impact: 'Ошибки: -94%, Время: -40%', 
      desc: 'Анализ контрактов, отчетности и Due Diligence.',
      icon: <Scale className="w-5 h-5" /> 
    },
    { 
      title: 'Клиентская поддержка', 
      impact: 'Решение проблем: +14%', 
      desc: 'Автоматизация стандартных запросов и помощь сотрудникам.',
      icon: <Layout className="w-5 h-5" /> 
    }
  ];

  const docUrl = "https://docs.google.com/document/d/1fyE7kvaLyP_ci9tRkxZ45CCjemyo0m1-LoZmO0Xvu_w/edit?usp=sharing";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-slate-900 p-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">ИИ-агент мониторинга УС</h1>
              <p className="text-slate-400 mt-2 text-lg">Архитектура и бизнес-логика системы управления инцидентами</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href={docUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold shadow-lg transition-all"
              >
                Подробное описание
                <ArrowRight className="w-4 h-4 text-white" />
              </a>

              <div className="flex gap-3">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                    <div className="text-xs text-slate-400 uppercase font-semibold">{stat.label}</div>
                    <div className="text-xl font-bold text-blue-400">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/50 p-2 gap-2 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('process')}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === 'process' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:bg-white/50'}`}
          >
            Процесс обработки
          </button>
          <button 
            onClick={() => setActiveTab('architecture')}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === 'architecture' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:bg-white/50'}`}
          >
            Внутренняя архитектура
          </button>
          <button 
            onClick={() => setActiveTab('business')}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === 'business' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:bg-white/50'}`}
          >
            Бизнес-кейсы
          </button>
        </div>

        {/* Main Content Area */}
        <div className="p-6 md:p-10 min-h-[500px]">
          
          {/* Tab 1: Process Flow */}
          {activeTab === 'process' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">Место агента в реальном процессе</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">Агент заменяет ручной этап работы сотрудника первой линии, принимая решения на основе структурированных данных.</p>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8">
                {[
                  { label: 'Банкомат', icon: <Database className="w-6 h-6" />, color: 'bg-slate-200' },
                  { label: 'ATM.Host', icon: <Settings className="w-6 h-6" />, color: 'bg-slate-300' },
                  { label: 'NLP/Хэштеги (Автоматика)', icon: <Zap className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
                  { label: 'Агент мониторинга', icon: <Cpu className="w-6 h-6" />, color: 'bg-blue-600 text-white', highlight: true },
                  { label: '1-я линия (Человек)', icon: <Briefcase className="w-6 h-6" />, color: 'bg-slate-100' }
                ].map((item, i, arr) => (
                  <React.Fragment key={i}>
                    <div className={`flex flex-col items-center gap-3 p-5 rounded-2xl w-full md:w-48 text-center transition-transform hover:scale-105 ${item.color} ${item.highlight ? 'ring-4 ring-blue-100 shadow-lg' : ''}`}>
                      <div className="p-3 rounded-full bg-white/20">
                        {item.icon}
                      </div>
                      <span className="text-sm font-bold leading-tight">{item.label}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <ArrowRight className="hidden md:block text-slate-300 w-6 h-6" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
                <div className="bg-blue-600 text-white p-2 rounded-lg">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 uppercase text-xs tracking-wider mb-1">Входные данные агента</h4>
                  <p className="text-blue-800 leading-relaxed">
                    Вместо UI-экранов агент получает единый <b>JSON-контракт</b>: слепок состояния устройства (1200 строк, 50 000 символов), содержащий техническое состояние, логи и историю.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Architecture Deep Dive */}
          {activeTab === 'architecture' && (
            <div className="grid md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">
              {[
                {
                  step: '1',
                  title: 'Интерпретация',
                  subtitle: 'Выбор сценария',
                  desc: 'Специализированный классификатор анализирует JSON и выбирает релевантную SOP. Гибридный подход (ML + Reasoning).',
                  tags: ['Точность 91.1%', 'Контекст устройства'],
                  icon: <Search className="w-8 h-8 text-blue-500" />
                },
                {
                  step: '2',
                  title: 'Reasoning',
                  subtitle: 'Логика инструкций',
                  desc: 'Прохождение графов в LangGraph. Использование Schema-Guided Reasoning для предсказуемых ответов в JSON-формате.',
                  tags: ['LangGraph', 'Экспертные подсказки'],
                  icon: <Settings className="w-8 h-8 text-indigo-500" />
                },
                {
                  step: '3',
                  title: 'Исполнение',
                  subtitle: 'Действие в контуре',
                  desc: 'Формирование команды (перезагрузка, инкассация, инженер) и передача в движок Activiti для выполнения.',
                  tags: ['Activiti BPM', 'Автоматический сброс'],
                  icon: <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                }
              ].map((card, i) => (
                <div key={i} className="relative group p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-lg border-4 border-white">
                    {card.step}
                  </div>
                  <div className="mb-6">{card.icon}</div>
                  <h3 className="text-xl font-bold mb-1">{card.title}</h3>
                  <div className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-widest">{card.subtitle}</div>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">{card.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag, j) => (
                      <span key={j} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Business Value */}
          {activeTab === 'business' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Глобальный потенциал</h3>
                    <p className="text-slate-400 mb-6">McKinsey оценивает вклад GenAI в экономику в <b>$2.6–4.4 трлн</b> ежегодно через автоматизацию интеллектуальной работы.</p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>Масштабирование без роста штата</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>Снижение операционных затрат</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>Минимизация человеческого фактора</span>
                      </div>
                    </div>
                  </div>
                  <BarChart3 className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5" />
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {industryUseCases.map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-200 bg-white flex items-start gap-4 hover:border-blue-200 transition-colors">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 mt-1">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{item.title}</h4>
                        <div className="text-emerald-600 font-bold text-xs uppercase my-1">{item.impact}</div>
                        <p className="text-slate-500 text-sm leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'IT-затраты', val: '-31%' },
                  { label: 'Потери простоя', val: '-36%' },
                  { label: 'Время обработки', val: '-9%' },
                  { label: 'Ошибки в финтехе', val: '-94%' }
                ].map((metric, i) => (
                  <div key={i} className="bg-slate-100 rounded-2xl p-4 text-center">
                    <div className="text-2xl font-black text-slate-800">{metric.val}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <ShieldAlert className="w-4 h-4 text-blue-500" />
            <span>Инфраструктура защищена экспертными подсказками и жесткими схемами JSON.</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 tracking-widest uppercase">
            <span>Powered by</span>
            <span className="bg-slate-800 text-white px-2 py-1 rounded">LangGraph</span>
            <span className="bg-slate-800 text-white px-2 py-1 rounded">Activiti</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
