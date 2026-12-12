import type { Exercise, Script } from '../../types';
import type { ExerciseAnswerState } from '../../hooks/useExerciseAnswer';
import { ChoiceExerciseView } from './ChoiceExercise';
import { BuildExerciseView } from './BuildExercise';
import { BlankExerciseView } from './BlankExercise';
import { MatchExerciseView } from './MatchExercise';
import { MorphemeBuildExerciseView } from './MorphemeBuildExercise';
import { MinimalPairExerciseView } from './MinimalPairExercise';
import { TransformExerciseView } from './TransformExercise';

interface Props {
  exercise: Exercise;
  script: Script;
  answer: ExerciseAnswerState;
  onMatchComplete: (mistakes: number) => void;
}

export function ExerciseView({ exercise, script, answer, onMatchComplete }: Props) {
  const shared = {
    script,
    checked: answer.checked,
    wrongMarks: answer.wrongMarks,
  };
  const content = getExerciseContent(exercise, shared, answer, script, onMatchComplete);
  return <div className="select-none">{content}</div>;
}

function getExerciseContent(exercise: Exercise, shared: Pick<ExerciseAnswerState, 'checked' | 'wrongMarks'> & { script: Script }, answer: ExerciseAnswerState, script: Script, onMatchComplete: (mistakes: number) => void) {
  if (exercise.type === 'choice') {
    return <ChoiceExerciseView {...shared} exercise={exercise} selected={answer.choiceSel} onChange={answer.setChoiceSel} />;
  }
  if (exercise.type === 'build') {
    return <BuildExerciseView {...shared} exercise={exercise} selected={answer.buildSel} onChange={answer.setBuildSel} />;
  }
  if (exercise.type === 'blank') {
    return <BlankExerciseView {...shared} exercise={exercise} selected={answer.blankSel} onChange={answer.setBlankSel} />;
  }
  if (exercise.type === 'match') {
    return <MatchExerciseView exercise={exercise} script={script} onComplete={onMatchComplete} />;
  }
  if (exercise.type === 'morpheme-build') {
    return <MorphemeBuildExerciseView {...shared} exercise={exercise} selected={answer.buildSel} onChange={answer.setBuildSel} />;
  }
  if (exercise.type === 'minimal-pair') {
    return <MinimalPairExerciseView {...shared} exercise={exercise} selected={answer.choiceSel} onChange={answer.setChoiceSel} />;
  }
  return <TransformExerciseView {...shared} exercise={exercise} selected={answer.choiceSel} onChange={answer.setChoiceSel} />;
}
