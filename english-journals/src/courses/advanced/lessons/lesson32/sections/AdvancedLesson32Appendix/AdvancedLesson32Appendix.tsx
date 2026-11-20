import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson32Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 32</h2>
      <Group>
        <p>32.1 Повторение использования артиклей a и the:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It’s **a** pity you can’t come to our party tonight.",
              ru: "Жаль, что ты не можешь прийти на наш прием сегодня вечером.",
            },
            {
              en: "He is **the** boss, and you have to talk to him.",
              ru: "Он босс, и тебе следует с ним поговорить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          32.2 Повторение использования артикля the и тех контекстов, в которых этот артикль не
          употребляется:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I enjoy **the** sunset.",
              ru: "Мне нравится закат солнца.",
            },
            {
              en: "What time did you start breakfast?",
              ru: "В котором часу ты начал завтрак?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>32.3 Повторение использования some и any:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can ask **any** member of staff in the office.",
              ru: "Можешь спросить *любого сотрудника* в офисе.",
            },
            {
              en: "I’ve bought **some** books.",
              ru: "Я купил *несколько* книг.",
            },
            {
              en: "He needs **some** eighty tyres",
              ru: "Ему нужно *около* восьмидесяти шин.",
            },
          ]}
        />
      </Group>
    </>
  );
}
