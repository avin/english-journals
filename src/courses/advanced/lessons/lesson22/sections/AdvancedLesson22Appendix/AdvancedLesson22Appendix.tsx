import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson22Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 22</h2>
      <Group>
        <p>
          22.1. Выражение <strong>the fact that</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The fact that** they refused to cooperate with us astounded us.",
              ru: "*То*, что они отказались сотрудничать с нами, поразило нас.",
            },
            {
              en: "He paid no attention to **the fact that** they were very noisy.",
              ru: "Он не обращал внимания на *то*, что они были очень шумные.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          22.2. Конструкция <strong>split infinitive</strong> - это такая инфинитивная конструкция,
          в которой частица <strong>to</strong> отделена от оставшейся части инфинитива. Она
          встречается как в разговорной, так и в письменной речи, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I want **to** slowly **drive** the car.",
              ru: "Я хочу медленно вести автомобиль.",
            },
          ]}
        />
        <p>Употребление этой конструкции может изменить значение предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "His idea was **to** really **change** the policy.",
              ru: "Его идея заключалась в том, чтобы действительно изменить тактику действий. (**really** относится к **change**)",
            },
            {
              en: "His idea was really **to change** the policy.",
              ru: "Его идея действительно заключалась в том, чтобы изменить тактику действий. (**really** относится к **idea**)",
            },
          ]}
        />
      </Group>
    </>
  );
}
