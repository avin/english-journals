import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson03Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 3</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>Actually, I&apos;m not sure whether the suites in that hotel are air-conditioned.</li>
          <li>I had hardly uttered these words when they began laughing.</li>
          <li>
            When John eventually arrived he said he was late because he hadn&apos;t allowed for
            traffic delays.
          </li>
          <li>I can hardly believe that Mary walked out on her husband.</li>
          <li>If you keep working so hard you will fall ill.</li>
          <li>
            You&apos;d better keep an eye on your belongings because the train is crowded and you
            can be easily robbed.
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "Вообще-то я не уверен, есть ли в номерах люкс той гостиницы кондиционеры.",
            "Едва я произнёс эти слова, как они начали смеяться.",
            "Когда Джон наконец приехал, он сказал, что опоздал, так как не учёл задержек на дорогах.",
            "Мне с трудом верится, что Мэри бросила своего мужа.",
            "Если ты будешь продолжать так много работать, ты заболеешь.",
            "Тебе лучше следить за своими вещами, потому что поезд переполнен и тебя могут легко обокрасть.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>Ты не сделал домашнее задание? Это так типично!</li>
          <li>В настоящее время рано говорить об этом (досл.: это далекая перспектива).</li>
          <li>Я не иду на прогулку, а остаюсь дома.</li>
          <li>Это исторические документы.</li>
          <li>Твоя логика довольно странная.</li>
          <li>У меня нет денег, и кроме того, я не хочу туда ехать в разгар сезона.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "You haven’t done your homework? It’s so typical!",
            "At present it’s a distant prospect.",
            "I’m not going for a walk but staying at home.",
            "These are historical documents.",
            "Your logic is rather strange.",
            "I have no money, and besides, I don’t want to go there at the height of the season.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Выберите правильный ответ:</p>
        <MultipleChoice
          items={[
            { prompt: "I'd like to buy an ... car.", options: ["a. economic", "b. economical"] },
            {
              prompt: "Is there any ... novel that you suggest I should read?",
              options: ["a. historic", "b. historical"],
            },
            {
              prompt: "She works ... at keeping herself slim.",
              options: ["a. hard", "b. hardly"],
            },
            {
              prompt: "Could you ... open the window, please?",
              options: ["a. possibly", "b. eventually"],
            },
          ]}
        />
        <HomeworkAnswers items={["b. economical", "b. historical", "a. hard", "a. possibly"]} />
      </Group>
      <p>Удачи!</p>
    </>
  );
}
