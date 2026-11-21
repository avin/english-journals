import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function IntermediateLesson27Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 27</h2>
      <Group>
        <p>
          27.1. Для обстоятельственных предложений условия характерны союзы{" "}
          <strong>if, unless, provided (that), in case</strong> или <strong>suppose:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They’ll get it on time **provided** you post it now.",
              ru: "Они получат это вовремя, если ты отправишь это сейчас.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.2. В обстоятельственных предложениях цели используются союзы{" "}
          <strong>so that</strong> и более формальное <strong>in order that</strong>. В книжной
          речи встречаются также <strong>that</strong> и <strong>lest</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He had changed his voice **lest** he should be recognized. / He had changed his voice **so that** he wouldn’t be recognized.",
              ru: "Он изменил голос, чтобы его не узнали.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.3. Для обстоятельственных предложений следствия характерны конструкции{" "}
          <strong>so ... that</strong>, <strong>such ... that</strong> и союз{" "}
          <strong>so that:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I was so tired that I fell asleep in my chair.",
              ru: "Я был таким уставшим, что заснул в своем кресле.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.4. В обстоятельственных предложениях образа действия используются союзы{" "}
          <strong>as, as if</strong> или <strong>as though:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The performance ended **as** we had been told it would.",
              ru: "Представление закончилось так, как нам раньше говорили.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.5. В уступительных придаточных предложениях используются союзы{" "}
          <strong>although, though, even if:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Although** these things had been predicted, they came as a surprise to me.",
              ru: "Несмотря на то, что эти вещи были предсказаны, они стали сюрпризом для меня.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.6. В сравнительных придаточных предложениях используются союзы{" "}
          <strong>as ... as, not so ... as, than:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is **not so** easy **as** it may seem.",
              ru: "Это не так легко, как может показаться.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.7. В обстоятельственных предложениях пропорции используется союз <strong>as:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**As** hour after hour went by, he became more and more anxious.",
              ru: "По мере того, как проходил час за часом, он становился все более и более беспокойным.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          27.8. В обстоятельственных ограничительных предложениях используется союз{" "}
          <strong>as far as:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**As far as** I’m concerned, they can do whatever they like.",
              ru: "Что касается меня, то они могут делать все, что им нравится.",
            },
          ]}
        />
      </Group>
    </>
  );
}
