import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson24Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 24</h2>
      <Group>
        <p>
          24.1. Употребление предлога <strong>with</strong>:
        </p>

        <p>1. В некоторых выражениях:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "white **with** fear (rage)",
              ru: "белый от страха (от ярости)",
            },
            {
              en: "red **with** anger (embarrassment)",
              ru: "красный от злости (смущения)",
            },
            { en: "green **with** envy", ru: "зеленый от зависти" },
            { en: "to shiver **with** cold", ru: "дрожать от холода" },
            {
              en: "to jump up and down **with** excitement",
              ru: "прыгать вверх и вниз от волнения (возбуждения)",
            },
            { en: "**with** this weather", ru: "при этой погоде" },
            { en: "**with** all this work", ru: "при всей этой работе" },
            {
              en: "**with** all the people away ill",
              ru: "при отсутствии всех больных",
            },
          ]}
        />

        <p>2. С некоторыми прилагательными:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "patient **with**",
              ru: "*терпеливый* по отношению к",
            },
            {
              en: "cross **with**",
              ru: "*злой* на",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.2. Различие между <strong>with</strong> и <strong>in</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I don't know the woman **with** the suitcase.",
              ru: "Я не знаю эту женщину с чемоданом.",
            },
            {
              en: "I don't know the woman **in** the red hat.",
              ru: "Я не знаю эту женщину в красной шляпе.",
            },
          ]}
        />
        <p>
          Кроме того, <strong>in</strong> используется для описания силы голоса, носимой одежды и
          используемых принадлежностей для письма:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Don't write it **in** pencil.",
              ru: "Не пиши это карандашом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.3. Различие между <strong>with</strong> и <strong>by</strong>:
        </p>

        <p>
          <strong>By</strong> используется для описания выполняемого действия каким-либо лицом;{" "}
          <strong>with</strong> - для описания предмета, с помощью которого выполняется действие:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The fire was put out **by** the firemen.",
              ru: "Пожар был затушен пожарными.",
            },
            {
              en: "The fire was put out **with** water.",
              ru: "Пожар был затушен водой.",
            },
          ]}
        />

        <p>
          В предложениях в страдательном залоге <strong>by</strong> используется для описания
          исполнителя действия - одушевленного или неодушевленного; <strong>with</strong> предваряет
          предмет:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He was hit **by** a ball.",
              ru: "Его ударило мячом. (сам мяч здесь играет роль как бы исполнителя действия; например: упал с крыши и ударил кого-то)",
            },
            {
              en: "He was hit **with** a ball.",
              ru: "Его ударили мячом. (здесь мяч - орудие в руках исполнителя действия, то есть удара)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.4. Разница между выражениями <strong>by the sea</strong> и{" "}
          <strong>near the sea</strong>:
        </p>
        <VocabList
          items={[
            {
              en: "by the sea",
              ru: "у моря (возле самого моря, так близко, что море можно увидеть)",
            },
            {
              en: "near the sea",
              ru: "у (около) моря (вблизи моря, но его нельзя увидеть невооруженным глазом)",
            },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They lived **by the sea**.",
              ru: "Они жили *у самого моря*.",
            },
            {
              en: "We spent our holidays **near the sea**.",
              ru: "Мы провели наш отпуск *недалеко от моря*.",
            },
          ]}
        />
      </Group>
    </>
  );
}
