import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Script } from './types';
import { findLesson, findNextLessonId } from './data';
import { grammarTopicForLesson } from './data/grammar-map';
import { useLockBodyScroll } from './hooks/useLockBodyScroll';
import { useProgress } from './hooks/useProgress';
import { useSwipeDownDismiss } from './hooks/useSwipeDownDismiss';
import { buildMarathon, buildWeakMarathon, type MarathonPlan } from './lib/marathon';
import { getLessonSessionSize } from './lib/exercise-rotation';
import { Home } from './sections/Home';
import { LessonRunner } from './sections/LessonRunner';
import { MarathonRunner } from './sections/MarathonRunner';
import { SummaryScreen } from './sections/SummaryScreen';

// Тяжёлые экраны (grammar.ts ~1400 строк, словарь ~18k пар) грузятся отдельными чанками.
const GrammarScreen = lazy(() =>
  import('./sections/GrammarScreen').then((m) => ({ default: m.GrammarScreen }))
);
const VocabScreen = lazy(() =>
  import('./sections/VocabScreen').then((m) => ({ default: m.VocabScreen }))
);
const ReadingScreen = lazy(() =>
  import('./sections/ReadingScreen').then((m) => ({ default: m.ReadingScreen }))
);
const WordLabScreen = lazy(() =>
  import('./sections/WordLabScreen').then((m) => ({ default: m.WordLabScreen }))
);

const GrammarTrainerScreen = lazy(() =>
  import('./sections/GrammarTrainerScreen').then((m) => ({ default: m.GrammarTrainerScreen }))
);
const TopicsScreen = lazy(() =>
  import('./sections/TopicsScreen').then((m) => ({ default: m.TopicsScreen }))
);
const ProfileScreen = lazy(() =>
  import('./sections/ProfileScreen').then((m) => ({ default: m.ProfileScreen }))
);

import { nextPalette, normalizePalette, type Palette } from './lib/palettes';
import { initTts } from './lib/tts';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { AuthScreen } from './sections/AuthScreen';
import { useAuth } from './hooks/useAuth';
import { getSettings, patchSettings, syncProgress, uploadProgress } from './lib/api';
import { savePreferences } from './lib/preferences';
import type { MainSection } from './components/MainMenu';

// TTS: load voices on app start.
initTts();

type View = 'home' | 'lesson' | 'marathon' | 'summary' | 'topics' | 'grammar' | 'vocab' | 'vocab-test' | 'reading' | 'lab' | 'trainer' | 'auth' | 'profile';

const SCRIPT_KEY = 'ucimo-srpski-script';
const PALETTE_KEY = 'ucimo-srpski-palette';

interface Summary {
  xp: number;
  total: number;
  mistakes: number;
  nextLessonId: string | null;
}

export default function App() {
  const [view, setView] = useState<View>('home');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [marathon, setMarathon] = useState<MarathonPlan | null>(null);
  const [grammarCtx, setGrammarCtx] = useState<{ topicId?: string } | null>(null);
  const [script, setScript] = useState<Script>(() => {
    const saved = localStorage.getItem(SCRIPT_KEY);
    return saved === 'cyrillic' ? 'cyrillic' : 'latin';
  });
  const { progress, completeLesson, unlockSection, markWordLearned, resetProgress, importProgress, recordError, fixError } = useProgress();
  const { user, loading: authLoading, register, login, logout } = useAuth();
  const navigate = useCallback((section: MainSection) => setView(section), []);
  const openAccount = useCallback(() => setView(user ? 'profile' : 'auth'), [user]);
  const [palette, setPalette] = useState<Palette>(() => normalizePalette(localStorage.getItem(PALETTE_KEY)));
  const [settingsUserId, setSettingsUserId] = useState<string | null>(null);
  const [progressUserId, setProgressUserId] = useState<string | null>(null);
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);
  useEffect(() => {
    if (palette === 'light') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.dataset.theme = palette;
    localStorage.setItem(PALETTE_KEY, palette);
  }, [palette]);
  const togglePalette = useCallback(() => {
    setPalette((p) => nextPalette(p));
  }, []);

  useEffect(() => {
    if (!user) return;
    void getSettings().then((settings) => {
      setScript(settings.script);
      setPalette(settings.palette);
      savePreferences({ dailyGoal: settings.dailyGoal });
      window.dispatchEvent(new Event('ucimo-preferences-sync'));
      setSettingsUserId(user.id);
    }).catch(() => undefined);
  }, [user]);

  useEffect(() => {
    if (!user || settingsUserId !== user.id) return;
    void patchSettings({ script, palette }).catch(() => undefined);
  }, [user, settingsUserId, script, palette]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void syncProgress(progressRef.current)
      .then((merged) => { if (active) importProgress(merged); })
      .catch(() => undefined)
      .finally(() => { if (active) setProgressUserId(user.id); });
    return () => { active = false; };
  }, [user, importProgress]);

  useEffect(() => {
    if (!user || progressUserId !== user.id) return;
    const timer = window.setTimeout(() => { void uploadProgress(progress).catch(() => undefined); }, 400);
    return () => window.clearTimeout(timer);
  }, [user, progressUserId, progress]);

  // Позиции скролла экранов: сохраняем при прокрутке и восстанавливаем
  // при возврате (в т.ч. по кнопке «назад»), чтобы не «прыгать» в самый верх.
  // Полноэкранные раннеры (урок/марафон/итог) не трогаем — они управляют
  // скроллом сами.
  const grammarOpen = grammarCtx !== null;
  const closeGrammar = useCallback(() => setGrammarCtx(null), []);
  useLockBodyScroll(grammarOpen);
  const { ref: grammarRef, dragY: grammarDragY, dragging: grammarDragging } =
    useSwipeDownDismiss<HTMLDivElement>({
      onClose: closeGrammar,
      enabled: grammarOpen,
    });
  const screenKey = grammarOpen ? 'grammar' : view;
  const scrollPositions = useRef<Record<string, number>>({});
  const screenKeyRef = useRef(screenKey);
  useEffect(() => {
    screenKeyRef.current = screenKey;
  }, [screenKey]);
  useEffect(() => {
    const onScroll = () => {
      scrollPositions.current[screenKeyRef.current] = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useLayoutEffect(() => {
    if (screenKey === 'lesson' || screenKey === 'marathon' || screenKey === 'summary') return;
    window.scrollTo(0, scrollPositions.current[screenKey] ?? 0);
  }, [screenKey]);

  useEffect(() => {
    localStorage.setItem(SCRIPT_KEY, script);
  }, [script]);

  // Кнопка/жест «назад» браузера ведёт внутрь приложения, а не наружу:
  // сначала закрывает грамматику поверх экрана, затем возвращает на главную
  useEffect(() => {
    if (view !== 'home') window.history.pushState({ app: view }, '');
  }, [view]);
  useEffect(() => {
    if (grammarOpen) window.history.pushState({ app: 'grammar' }, '');
  }, [grammarOpen]);
  useEffect(() => {
    const onPop = () => {
      if (grammarOpen) {
        setGrammarCtx(null);
      } else if (view !== 'home') {
        setActiveLessonId(null);
        setMarathon(null);
        setSummary(null);
        setView('home');
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [grammarOpen, view]);

  const startLesson = useCallback((lessonId: string) => {
    setActiveLessonId(lessonId);
    setView('lesson');
  }, []);

  const finishLesson = useCallback(
    (lessonId: string, xp: number, mistakes: number) => {
      completeLesson(lessonId, xp);
      const loc = findLesson(lessonId);
      const lesson = loc ? loc.theme.lessons[loc.lessonIndex] : null;
      setSummary({
        xp,
        total: lesson ? getLessonSessionSize(lesson) : 0,
        mistakes,
        nextLessonId: findNextLessonId([...progress.completedLessons, lessonId]),
      });
      setView('summary');
    },
    [completeLesson, progress.completedLessons]
  );

  const startMarathon = useCallback(
    (sectionIndex: number) => {
      const plan = buildMarathon(sectionIndex, progress.completedLessons);
      if (!plan || plan.exercises.length === 0) return;
      setMarathon(plan);
      setView('marathon');
    },
    [progress.completedLessons]
  );

  const startWeakMarathon = useCallback(() => {
    const plan = buildWeakMarathon(progress.errorStats);
    if (!plan || plan.exercises.length === 0) return;
    setMarathon(plan);
    setView('marathon');
  }, [progress.errorStats]);

  const finishMarathon = useCallback(
    (xp: number, _correct: number, mistakes: number) => {
      if (marathon) {
        const nextLesson = marathon.lessonsToComplete[0];
        if (nextLesson) completeLesson(nextLesson, xp);
        if (marathon.sectionIndex >= 0) unlockSection(marathon.sectionIndex);
        setSummary({
          xp,
          total: marathon.exercises.length,
          mistakes,
          nextLessonId: findNextLessonId(
            nextLesson ? [...progress.completedLessons, nextLesson] : progress.completedLessons
          ),
        });
      }
      setMarathon(null);
      setView('summary');
    },
    [marathon, completeLesson, unlockSection, progress.completedLessons]
  );

  const openGrammarFromLesson = useCallback(() => {
    const topicId = activeLessonId ? grammarTopicForLesson(activeLessonId) : undefined;
    setGrammarCtx({ topicId });
  }, [activeLessonId]);

  const location = activeLessonId ? findLesson(activeLessonId) : null;
  const summaryNextLoc = summary?.nextLessonId ? findLesson(summary.nextLessonId) : null;

  let content: React.ReactNode;

  if (authLoading && (view === 'auth' || view === 'profile')) {
    content = <div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">Восстанавливаем сессию…</div>;
  } else if (view === 'marathon' && marathon) {
    content = (
      <MarathonRunner
        key={`${marathon.sectionTitle}-${marathon.exercises.length}`}
        exercises={marathon.exercises}
        sectionTitle={marathon.sectionTitle}
        color={marathon.color}
        colorDeep={marathon.colorDeep}
        script={script}
        onExit={() => {
          setMarathon(null);
          setView('home');
        }}
        onComplete={finishMarathon}
        onOpenGrammar={() => setGrammarCtx({})}
      />
    );
  } else if (view === 'lesson' && location) {
    content = (
      <LessonRunner
        key={activeLessonId}
        location={location}
        script={script}
        onExit={() => setView('home')}
        onComplete={finishLesson}
        onOpenGrammar={openGrammarFromLesson}
        onMistake={() => {
          if (activeLessonId) {
            const topic = grammarTopicForLesson(activeLessonId);
            if (topic) recordError(topic);
          }
        }}
      />
    );
  } else if (view === 'summary' && summary) {
    content = (
      <SummaryScreen
        xp={summary.xp}
        total={summary.total}
        mistakes={summary.mistakes}
        streak={progress.streak}
        nextLessonTitle={summaryNextLoc ? summaryNextLoc.theme.lessons[summaryNextLoc.lessonIndex].titleRu : null}
        onContinue={() => {
          setActiveLessonId(null);
          setSummary(null);
          setView('home');
        }}
        onNextLesson={
          summary.nextLessonId
            ? () => {
                setSummary(null);
                startLesson(summary.nextLessonId!);
              }
            : undefined
        }
      />
    );
  } else if (view === 'auth') {
    content = (
      <AuthScreen
        onBack={() => setView('home')}
        onAuthenticated={() => setView('profile')}
        register={register}
        login={login}
      />
    );
  } else if (view === 'profile' && user) {
    content = (
      <ProfileScreen
        user={user}
        script={script}
        palette={palette}
        progress={progress}
        onBack={() => setView('home')}
        onOpenVocab={() => setView('vocab')}
        onOpenVocabTest={() => setView('vocab-test')}
        onStartWeakMarathon={startWeakMarathon}
        onToggleScript={() => setScript((s) => (s === 'latin' ? 'cyrillic' : 'latin'))}
        onSelectPalette={setPalette}
        onLogout={() => { setView('auth'); void logout(); }}
      />
    );
  } else if (view === 'topics') {
    content = (
      <TopicsScreen
        script={script}
        onMarkLearned={markWordLearned}
        onBack={() => setView('home')}
      />
    );
  } else if (view === 'grammar') {
    content = <GrammarScreen script={script} onBack={() => setView('home')} />;
  } else if (view === 'vocab' || view === 'vocab-test') {
    content = (
      <VocabScreen
        script={script}
        learnedWords={progress.learnedWords}
        initialMode={view === 'vocab-test' ? 'test' : 'themes'}
        onMarkLearned={markWordLearned}
        onBack={() => setView('home')}
      />
    );
  } else if (view === 'reading') {
    content = <ReadingScreen script={script} onBack={() => setView('home')} />;
  } else if (view === 'lab') {
    content = <WordLabScreen script={script} onBack={() => setView('home')} />;
  } else if (view === 'trainer') {
    content = <GrammarTrainerScreen script={script} onBack={() => setView('home')} errorStats={progress.errorStats} onFixError={fixError} />;
  } else {
    content = (
      <Home
        script={script}
        palette={palette}
        onSelectPalette={setPalette}
        progress={progress}
        onStartLesson={startLesson}
        onStartSection={startMarathon}
        onResetProgress={resetProgress}
        onImportProgress={importProgress}
        onStartWeakMarathon={startWeakMarathon}
        hasWeakSpots={Object.values(progress.errorStats).some((n) => n >= 2)}
      />
    );
  }

  const showFooter = view !== 'lesson' && view !== 'marathon';
  const mainSection: MainSection | undefined = view === 'vocab-test' ? 'vocab' : view === 'vocab' || view === 'topics' || view === 'grammar' || view === 'trainer' || view === 'reading' || view === 'lab' ? view : undefined;
  const showMainHeader = view === 'home' || mainSection !== undefined;

  return (
    <div className="flex min-h-dvh flex-col">
      {showMainHeader && (
        <AppHeader
          current={mainSection}
          script={script}
          palette={palette}
          streak={progress.streak}
          xp={progress.xp}
          isAuthenticated={user !== null}
          onHome={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onNavigate={navigate}
          onToggleScript={() => setScript((s) => (s === 'latin' ? 'cyrillic' : 'latin'))}
          onTogglePalette={togglePalette}
          onOpenAccount={openAccount}
        />
      )}
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-dvh" />}>{content}</Suspense>
      </main>
      {showFooter && <AppFooter />}
      {grammarCtx && (
        <div
          ref={grammarRef}
          className="fixed inset-0 z-50 overflow-y-auto bg-background"
          style={{
            transform: grammarDragY ? `translateY(${grammarDragY}px)` : undefined,
            transition: grammarDragging ? 'none' : 'transform 200ms ease',
          }}
        >
          <Suspense fallback={<div className="min-h-dvh" />}>
            <GrammarScreen
              script={script}
              onBack={closeGrammar}
              initialTopicId={grammarCtx.topicId}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
