import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Bus,
  CalendarDays,
  Check,
  ChevronRight,
  CloudSun,
  Coffee,
  Compass,
  Drama,
  Droplets,
  Egg,
  Flower2,
  HandHeart,
  HeartHandshake,
  House,
  Library,
  MessagesSquare,
  Plane,
  ScrollText,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
  Trophy,
  Users,
  Wheat,
  type LucideIcon,
} from 'lucide-react';
import type { Script } from '../types';
import { topicPacks, type TopicIconName, type TopicPack } from '../data/topics';
import type { VocabWord } from '../data/vocab';
import { getTopicWordPool, pickTopicWords } from '../lib/topic-session';
import {
  loadTopicProgress,
  saveTopicProgress,
  type TopicProgress,
  type TopicProgressStore,
} from '../lib/topic-progress';
import { loadTrainerTopic, type TrainerTopic } from '../data/grammar-trainer';
import { TopicRunner } from './GrammarTrainerScreen';
import { FlashcardSession, type FlashcardItem } from '../components/FlashcardSession';
import { TopicPractice } from '../components/TopicPractice';
import { sr } from '../lib/transliterate';
import { cn } from '@/lib/utils';

const TOPIC_ICONS: Record<TopicIconName, LucideIcon> = {
  coffee: Coffee,
  shopping: ShoppingCart,
  city: Bus,
  travel: Plane,
  doctor: Stethoscope,
  home: House,
  family: Users,
  work: Briefcase,
  weather: CloudSun,
  sport: Trophy,
  tech: Smartphone,
  culture: Drama,
  slava: Wheat,
  christmas: Sparkles,
  easter: Egg,
  holidays: CalendarDays,
  gifts: HandHeart,
  epiphany: Droplets,
  spring: Flower2,
  summer: Sun,
  wedding: HeartHandshake,
};

const TRAINER_LEVELS: Record<string, string> = {
  beginner: 'A1',
  elementary: 'A2',
  'pre-intermediate': 'B1',
  intermediate: 'B1+',
  'upper-intermediate': 'B2',
  advanced: 'C1',
};

interface Props {
  script: Script;
  /** Отметить словарное слово выученным (общий прогресс слов). */
  onMarkLearned: (wordId: string) => void;
  onBack: () => void;
}

interface StepState {
  words: boolean;
  phrases: boolean;
  grammar: boolean;
  practice: boolean;
  doneCount: number;
}

function getStepState(topic: TopicPack, progress: TopicProgress): StepState {
  const grammarIds = topic.trainerTopics.map((t) => t.id);
  const words = Boolean(progress.wordsDone);
  const phrases = Boolean(progress.phrasesDone);
  const grammar =
    grammarIds.length === 0 ||
    grammarIds.every((id) => progress.grammarDone?.includes(id));
  const practice =
    progress.practiceBest !== undefined && progress.practiceTotal !== undefined;
  return {
    words,
    phrases,
    grammar,
    practice,
    doneCount: [words, phrases, grammar, practice].filter(Boolean).length,
  };
}

export function TopicsScreen({ script, onMarkLearned, onBack }: Props) {
  const [store, setStore] = useState<TopicProgressStore>(loadTopicProgress);
  const [openTopicId, setOpenTopicId] = useState<string | null>(null);

  const updateTopic = (topicId: string, patch: Partial<TopicProgress>) => {
    setStore((prev) => {
      const next: TopicProgressStore = {
        ...prev,
        [topicId]: { ...prev[topicId], ...patch },
      };
      saveTopicProgress(next);
      return next;
    });
  };

  const openTopic = openTopicId
    ? topicPacks.find((topic) => topic.id === openTopicId) ?? null
    : null;

  if (openTopic) {
    return (
      <TopicPage
        key={openTopic.id}
        topic={openTopic}
        script={script}
        progress={store[openTopic.id] ?? {}}
        onUpdate={(patch) => updateTopic(openTopic.id, patch)}
        onMarkLearned={onMarkLearned}
        onBack={() => setOpenTopicId(null)}
      />
    );
  }

  const completedCount = topicPacks.filter(
    (topic) => getStepState(topic, store[topic.id] ?? {}).doneCount === 4
  ).length;

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="sticky top-11 z-40 mb-3">
        <header className="section-title pointer-events-auto relative z-10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              aria-label="К урокам"
              className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="flex items-center gap-2 font-display text-2xl text-[hsl(var(--primary))]">
              <Compass className="h-5 w-5" aria-hidden="true" />
              Темы
            </h1>
            <span className="ml-auto text-sm font-medium tabular-nums text-muted-foreground">
              {completedCount}/{topicPacks.length}
            </span>
          </div>
        </header>
      </div>

      <p className="mb-4 text-sm font-semibold text-muted-foreground">
        Ситуативные мини-курсы и сербские праздники: слова, живые фразы, грамматика
        и итоговая практика вокруг одной темы.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {topicPacks.map((topic) => {
          const Icon = TOPIC_ICONS[topic.icon];
          const steps = getStepState(topic, store[topic.id] ?? {});
          const wordCount = Math.min(
            topic.wordLimit ?? 20,
            getTopicWordPool(topic).length
          );
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setOpenTopicId(topic.id);
                window.scrollTo(0, 0);
              }}
              className="lift flex w-full cursor-pointer flex-col gap-3 rounded-[22px] border border-border bg-card p-4 text-left"
            >
              <span className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--tint))] text-[hsl(var(--primary))]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[15px] font-semibold">{topic.titleRu}</span>
                    {steps.doneCount === 4 && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[hsl(var(--success))]"
                        aria-label="Тема пройдена"
                      />
                    )}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {sr(topic.titleSr, script)} · CEFR {topic.cefr}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </span>
              <span className="block text-[13px] leading-snug text-muted-foreground">
                {topic.descriptionRu}
              </span>
              <span className="mt-auto flex items-center gap-2">
                <span
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"
                  aria-hidden="true"
                >
                  <span
                    className="block h-full rounded-full bg-[hsl(var(--primary))] transition-all"
                    style={{ width: `${steps.doneCount * 25}%` }}
                  />
                </span>
                <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                  {wordCount} слов · {topic.phrases.length} фраз
                </span>
                <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                  {steps.doneCount}/4
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

type TopicStep = 'menu' | 'words' | 'phrases' | 'grammar' | 'trainer' | 'practice';

function TopicPage({
  topic,
  script,
  progress,
  onUpdate,
  onMarkLearned,
  onBack,
}: {
  topic: TopicPack;
  script: Script;
  progress: TopicProgress;
  onUpdate: (patch: Partial<TopicProgress>) => void;
  onMarkLearned: (wordId: string) => void;
  onBack: () => void;
}) {
  const [step, setStep] = useState<TopicStep>('menu');
  // Порция слов фиксируется при входе в тему, чтобы слова и практика
  // работали с одним и тем же набором.
  const [words] = useState<VocabWord[]>(() => pickTopicWords(topic));
  const [wordPool] = useState<VocabWord[]>(() => getTopicWordPool(topic));
  const [trainer, setTrainer] = useState<TrainerTopic | null>(null);
  const [loadingTrainerId, setLoadingTrainerId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);

  const steps = getStepState(topic, progress);

  const wordItems = useMemo<FlashcardItem[]>(
    () =>
      words.map((word) => ({
        id: word.id,
        sr: word.sr,
        ru: word.ru,
        example: word.example,
      })),
    [words]
  );

  const phraseItems = useMemo<FlashcardItem[]>(
    () =>
      topic.phrases.map((phrase, index) => ({
        id: `${topic.id}-phrase-${index}`,
        sr: phrase.sr,
        ru: phrase.ru,
      })),
    [topic]
  );

  const finishGrammar = (trainerId: string) => {
    const done = new Set(progress.grammarDone ?? []);
    done.add(trainerId);
    onUpdate({ grammarDone: [...done] });
  };

  const openTrainer = async (id: string) => {
    setLoadingTrainerId(id);
    setLoadError(false);
    const loaded = await loadTrainerTopic(id);
    setLoadingTrainerId(null);
    if (loaded) {
      setTrainer(loaded);
      setStep('trainer');
      window.scrollTo(0, 0);
    } else {
      setLoadError(true);
    }
  };

  if (step === 'words') {
    return (
      <FlashcardSession
        key={`${topic.id}-words`}
        title="Слова темы"
        subtitle={topic.titleRu}
        items={wordItems}
        script={script}
        onKnown={onMarkLearned}
        onFinish={() => onUpdate({ wordsDone: true })}
        onExit={() => setStep('menu')}
      />
    );
  }

  if (step === 'phrases') {
    return (
      <FlashcardSession
        key={`${topic.id}-phrases`}
        title="Фразы темы"
        subtitle={topic.titleRu}
        items={phraseItems}
        script={script}
        onFinish={() => onUpdate({ phrasesDone: true })}
        onExit={() => setStep('menu')}
      />
    );
  }

  if (step === 'practice') {
    return (
      <TopicPractice
        key={topic.id}
        topic={topic}
        words={words}
        wordPool={wordPool}
        script={script}
        onExit={() => setStep('menu')}
        onFinish={(correct, total) =>
          onUpdate({
            practiceBest: Math.max(progress.practiceBest ?? 0, correct),
            practiceTotal: total,
          })
        }
      />
    );
  }

  if (step === 'trainer' && trainer) {
    return (
      <TopicRunner
        key={trainer.id}
        topic={trainer}
        script={script}
        backLabel="К теме"
        onBack={() => {
          setTrainer(null);
          setStep('menu');
        }}
        onFinish={(trainerId) => finishGrammar(trainerId)}
      />
    );
  }

  if (step === 'grammar') {
    return (
      <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
        <div className="sticky top-11 z-40 mb-3">
          <header className="section-title pointer-events-auto relative z-10 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep('menu')}
                aria-label="К теме"
                className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1">
                <h1 className="truncate font-display text-xl text-[hsl(var(--primary))]">
                  Грамматика темы
                </h1>
                <p className="truncate text-xs text-muted-foreground">{topic.titleRu}</p>
              </div>
            </div>
          </header>
        </div>

        <p className="mb-4 text-sm font-semibold text-muted-foreground">
          Правило и короткая тренировка по грамматике, которая встречается в ситуациях
          этой темы.
        </p>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {topic.trainerTopics.map((link) => {
            const done = progress.grammarDone?.includes(link.id) ?? false;
            const level = TRAINER_LEVELS[link.id.split('-')[0]] ?? '';
            const busy = loadingTrainerId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                disabled={loadingTrainerId !== null}
                onClick={() => void openTrainer(link.id)}
                className="flex w-full cursor-pointer items-center gap-3 border-t border-border px-4 py-3 text-left transition-colors first:border-t-0 hover:bg-secondary disabled:opacity-60"
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    done
                      ? 'bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]'
                      : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {done ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Library className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{link.titleRu}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {level} · тема тренажёра
                  </span>
                </span>
                {busy ? (
                  <span className="shrink-0 text-xs text-muted-foreground">Загружаю…</span>
                ) : (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {loadError && (
          <p className="mt-3 text-sm font-medium text-[hsl(var(--error))]">
            Не удалось загрузить тему тренажёра. Попробуйте ещё раз.
          </p>
        )}
      </div>
    );
  }

  const allDone = steps.doneCount === 4;
  const nextStep: TopicStep = !steps.words
    ? 'words'
    : !steps.phrases
      ? 'phrases'
      : !steps.grammar
        ? 'grammar'
        : 'practice';
  const ctaLabel = allDone
    ? 'Повторить практику'
    : steps.doneCount > 0
      ? 'Продолжить тему'
      : 'Начать тему';

  const practicePct =
    progress.practiceBest !== undefined && progress.practiceTotal
      ? Math.round((progress.practiceBest / progress.practiceTotal) * 100)
      : null;

  const Icon = TOPIC_ICONS[topic.icon];

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="sticky top-11 z-40 mb-3">
        <header className="section-title pointer-events-auto relative z-10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              aria-label="К темам"
              className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="flex items-center gap-2 truncate font-display text-xl text-[hsl(var(--primary))]">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="truncate">{topic.titleRu}</span>
              </h1>
              <p className="truncate text-xs text-muted-foreground">
                {sr(topic.titleSr, script)} · CEFR {topic.cefr}
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
              {steps.doneCount}/4
            </span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-valuenow={steps.doneCount * 25}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Пройдено шагов темы"
          >
            <div
              className="h-full rounded-full bg-[hsl(var(--primary))] transition-all"
              style={{ width: `${steps.doneCount * 25}%` }}
            />
          </div>
        </header>
      </div>

      <p className="mb-2 text-sm font-semibold text-muted-foreground">{topic.descriptionRu}</p>
      <p className="mb-4 text-xs text-muted-foreground">
        В этом заходе: {words.length} слов из {wordPool.length} подходящих ·{' '}
        {topic.phrases.length} фраз.
      </p>

      <button
        type="button"
        onClick={() => {
          setStep(allDone ? 'practice' : nextStep);
          window.scrollTo(0, 0);
        }}
        className="btn-push btn-gradient mb-4 w-full px-6 py-3"
      >
        {ctaLabel}
      </button>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <StepRow
          icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
          title="Слова"
          subtitle={`${words.length} слов · карточки на запоминание`}
          done={steps.words}
          onClick={() => setStep('words')}
        />
        <StepRow
          icon={<MessagesSquare className="h-4 w-4" aria-hidden="true" />}
          title="Фразы"
          subtitle={`${topic.phrases.length} живых фраз по ситуации`}
          done={steps.phrases}
          onClick={() => setStep('phrases')}
        />
        <StepRow
          icon={<Library className="h-4 w-4" aria-hidden="true" />}
          title="Грамматика"
          subtitle={topic.trainerTopics.map((t) => t.titleRu).join(' · ')}
          done={steps.grammar}
          onClick={() => setStep('grammar')}
        />
        <StepRow
          icon={<Target className="h-4 w-4" aria-hidden="true" />}
          title="Практика"
          subtitle={`Итоговый тест · ${topic.practiceSize ?? 12} заданий${
            practicePct !== null ? ` · лучший результат ${practicePct}%` : ''
          }`}
          done={steps.practice}
          onClick={() => setStep('practice')}
        />
      </div>

      {topic.cultureNotes && topic.cultureNotes.length > 0 && (
        <section className="mt-6" aria-labelledby="culture-notes-title">
          <div className="mb-2 flex items-center gap-2 px-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <ScrollText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="culture-notes-title" className="text-sm font-semibold">
                Заметки культуролога
              </h2>
              <p className="truncate text-xs text-muted-foreground">
                {sr('Kulturološke beleške iz Srbije', script)}
              </p>
            </div>
          </div>
          <ol className="overflow-hidden rounded-xl border border-border bg-card">
            {topic.cultureNotes.map((note, index) => (
              <li
                key={note.sr}
                className="flex gap-3 border-t border-border px-4 py-3 first:border-t-0"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--tint))] text-xs font-bold text-[hsl(var(--primary))]">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm leading-snug">{sr(note.sr, script)}</p>
                  <p className="text-xs leading-snug text-muted-foreground">{note.ru}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

function StepRow({
  icon,
  title,
  subtitle,
  done,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full cursor-pointer items-center gap-3 border-t border-border px-4 py-3 text-left transition-colors first:border-t-0 hover:bg-secondary"
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
          done
            ? 'bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]'
            : 'bg-secondary text-muted-foreground'
        )}
      >
        {done ? <Check className="h-4 w-4" aria-hidden="true" /> : icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </button>
  );
}
