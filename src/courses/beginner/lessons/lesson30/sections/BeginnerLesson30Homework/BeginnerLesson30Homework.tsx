import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson30Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 30</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Having little time, she cannot wait for you now.</li>
          <li>Getting out of his car, he crossed the street.</li>
          <li>I met her twice the day before yesterday.</li>
          <li>This is the cleanest river there is.</li>
          <li>We cannot waste our time on that subject.</li>
          <li>What is the canal polluted with?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Так как у неё мало времени, она не может сейчас ждать тебя.",
            "Выйдя из своей машины, он перешёл улицу.",
            "Я дважды встретил её позавчера.",
            "Это самая чистая река, какая только есть.",
            "Мы не можем тратить время на эту тему.",
            "Чем загрязнён канал?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>
            Это неудачное время года (досл.: плохой сезон) для работников сельского хозяйства,
            которые выращивают зерновые.
          </li>
          <li>Заголовки в газетах были о дорогой коллекции.</li>
          <li>Ты должен это сделать только один раз.</li>
          <li>Время от времени она теряет терпение.</li>
          <li>Вы можете описать, что показано на экране?</li>
          <li>Его попытка удалась несколько минут тому назад.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "This is a bad season for farmers growing corn.",
            "The headlines in the newspapers were about the expensive collection.",
            "You have to do it only once.",
            "From time to time she loses her patience.",
            "Can you describe what is shown on the screen?",
            "His attempt succeeded a few minutes ago.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>It sounds badly.</li>
          <li>The clock striked eleven.</li>
          <li>I told him twice times.</li>
          <li>She sings in a lovelily way.</li>
          <li>The watch works digital.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "It sounds bad.",
            "The clock struck eleven.",
            "I told him twice.",
            "She sings in a lovely way.",
            "The watch works digitally.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
