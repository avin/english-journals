import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson21Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 21</h2>
      <Group>
        <p>
          <strong>А.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Which is the more exciting of these two films?</li>
          <li>The fast ones are very expensive.</li>
          <li>The scene was very moving.</li>
          <li>I will do this job for you.</li>
          <li>We smoke as little as they do.</li>
          <li>It is getting more and more cloudy.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Который из этих двух фильмов более захватывающий?",
            "Быстрые очень дорогие.",
            "Сцена была очень трогательной.",
            "Я сделаю эту работу для тебя.",
            "Мы курим так же мало, как и они.",
            "Становится всё более и более облачно.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>В.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Я попросила его выбрать, и он так и сделал.</li>
          <li>Я прошу этот, экономичный.</li>
          <li>Он зарабатывает меньше, чем она (зарабатывает).</li>
          <li>Эта запасная покрышка надёжна?</li>
          <li>Что делает этот механик?</li>
          <li>
            Я все чаще и чаще испытываю сонливость (<em>досл.:</em> чувствую себя сонным).
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "I asked him to choose, and he did.",
            "I would like this one, the economical one.",
            "He earns less than she does.",
            "Is this spare tyre reliable?",
            "What does this mechanic do?",
            "I feel sleepy more and more often.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>С.</strong> <em>Исправьте ошибку в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>This is a useles task.</li>
          <li>I drink less then he do.</li>
          <li>The red one are sweeter.</li>
          <li>I can do it more easier.</li>
          <li>Is the engine accelerating good?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "This is a useless task.",
            "I drink less than he does.",
            "The red one is sweeter.",
            "I can do it more easily.",
            "Is the engine accelerating well?",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
