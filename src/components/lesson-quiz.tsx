import { useEffect, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { QuizItem } from "@/content/types";
import { useI18n } from "@/lib/i18n";

type Props = {
  lessonId: string;
  items: QuizItem[];
  onScore: (lessonId: string, correct: number, total: number) => void;
};

function emptyAnswers(count: number): (number | null)[] {
  return Array.from({ length: count }, () => null);
}

export function LessonQuiz({ lessonId, items, onScore }: Props) {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<(number | null)[]>(() => emptyAnswers(items.length));
  const [reported, setReported] = useState(false);

  const answeredAll = answers.every((a) => a !== null);
  const correct = answers.reduce<number>(
    (sum, a, i) => sum + (a === items[i]?.correct ? 1 : 0),
    0,
  );

  // Keyed on the lesson, not the items: switching language swaps the items array,
  // and the student's answers must survive that.
  useEffect(() => {
    setAnswers(emptyAnswers(items.length));
    setReported(false);
  }, [items.length, lessonId]);

  useEffect(() => {
    if (answeredAll && !reported) {
      onScore(lessonId, correct, items.length);
      setReported(true);
    }
  }, [answeredAll, reported, onScore, lessonId, correct, items.length]);

  function answer(qi: number, oi: number) {
    setAnswers((prev) => {
      if (prev[qi] !== null) return prev;
      const next = [...prev];
      next[qi] = oi;
      return next;
    });
  }

  function retry() {
    setAnswers(emptyAnswers(items.length));
    setReported(false);
  }

  return (
    <div className="space-y-5">
      {items.map((item, qi) => {
        const chosen = answers[qi];
        const done = chosen !== null;
        const isRight = chosen === item.correct;
        return (
          <div
            key={qi}
            className="rounded-xl border border-border bg-card p-5"
            data-testid={`quiz-question-${qi}`}
          >
            <p className="font-display text-base font-semibold text-foreground">
              {qi + 1}. {item.q}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {item.options.map((option, oi) => {
                const isChosen = done && chosen === oi;
                const isCorrect = oi === item.correct;
                let tone = "border-border bg-background hover:bg-secondary";
                if (done && isCorrect) tone = "border-success bg-success/10 text-success";
                else if (isChosen && !isCorrect) tone = "border-destructive bg-destructive/10 text-destructive";
                else if (done) tone = "border-border bg-background opacity-60";
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={done}
                    onClick={() => answer(qi, oi)}
                    className={`flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${tone}`}
                  >
                    {done && isCorrect ? (
                      <Check className="size-4 shrink-0" />
                    ) : isChosen ? (
                      <X className="size-4 shrink-0" />
                    ) : (
                      <span className="size-4 shrink-0 rounded-full border border-border" />
                    )}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {done && (
              <p
                className={`mt-3 rounded-lg px-3 py-2 text-sm ${
                  isRight ? "bg-success/10 text-success" : "bg-secondary text-secondary-foreground"
                }`}
              >
                {item.why}
              </p>
            )}
          </div>
        );
      })}

      {answeredAll && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-secondary p-5">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              {correct} / {items.length}
            </Badge>
            <p className="text-sm text-muted-foreground">
              {correct === items.length ? t.quiz.allCorrect : t.quiz.tryAgainHint}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={retry}>
            <RotateCcw className="size-4" />
            {t.quiz.retry}
          </Button>
        </div>
      )}
    </div>
  );
}
