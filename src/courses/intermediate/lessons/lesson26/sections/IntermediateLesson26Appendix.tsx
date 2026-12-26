import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function IntermediateLesson26Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 26</h2>
      <Group>
        <p>
          26.1. Вопросительные и отрицательные предложения, в которых используется глагол{" "}
          <strong>to have</strong> в значении, отличном от <em>иметь</em>, образуются при помощи
          вспомогательного глагола <strong>to do</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **didn’t have** a good time, did they?",
              ru: "Они не провели время хорошо, не так ли?",
            },
            {
              en: "I **didn’t have** any letters this morning.",
              ru: "Сегодня утром я не получил никаких писем.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          26.2. Союзы соединяют предложения или слова. Сочинительные союзы соединяют однородные
          предложения (например, два главных или два придаточных):
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He went home, **but** I stayed a little bit longer.",
              ru: "Он пошел домой, а я остался немного дольше.",
            },
            { en: "Either you or he will be chosen.", ru: "Будет выбран он или ты." },
          ]}
        />
      </Group>
      <Group>
        <p>
          26.3. Подчинительный союз обычно соединяет главные предложения с придаточными. Одним из
          типов придаточных предложений является обстоятельственное предложение времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Before** he left he made a call.",
              ru: "Прежде чем уйти, он позвонил по телефону.",
            },
            {
              en: "Do it **whenever** there’s an opportunity.",
              ru: "Делай это всякий раз, когда есть возможность.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>26.4. Союзы, употребляющиеся в придаточных обстоятельственных предложениях причины:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He could not go in **because** the door was locked.",
              ru: "Он не мог войти, потому что дверь была закрыта.",
            },
            {
              en: "**As** I had visitors I could not do any work.",
              ru: "Так как у меня были гости, я не мог заниматься какой-либо работой.",
            },
            {
              en: "**Since** you won’t do it, I will have to do it myself.",
              ru: "Поскольку ты не хочешь это делать, я сделаю это сам.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>26.5. Союзы, употребляющиеся в обстоятельственных предложениях места:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Wherever** you go, you leave muddy footprints.",
              ru: "Куда бы ты ни пошёл, ты оставляешь грязные следы.",
            },
            {
              en: "I found an empty space **where** our house used to be.",
              ru: "Там, где когда-то стоял наш дом, я нашел пустое место.",
            },
          ]}
        />
      </Group>
    </>
  );
}
