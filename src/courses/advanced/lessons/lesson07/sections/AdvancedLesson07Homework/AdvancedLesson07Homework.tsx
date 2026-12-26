import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson07Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 7</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>He must have gone northwards.</li>
          <li>All my attempts to get my car started were futile.</li>
          <li>You might have let me know that you were going to change your plans.</li>
          <li>You let out the clutch far too quickly.</li>
          <li>Watch out for the vehicle on the right.</li>
          <li>You needn&apos;t have rushed to your uncle. He knew you would come a bit later.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Должно быть, он пошёл на север.",
            "Все мои попытки завести машину были тщетны.",
            "Ты мог бы сообщить мне, что собираешься изменить свои планы.",
            "Ты отпустил сцепление слишком быстро.",
            "Берегись машины справа.",
            "Тебе не нужно было мчаться к своему дяде. Он знал, что ты придёшь немного позже.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <ol>
          <li>Я поднял газету, которая лежала на стуле.</li>
          <li>Я заметил серьезную ошибку в твоей диссертации.</li>
          <li>
            Подожди минутку, сейчас я принесу кофе. <em>(не используйте wait)</em>
          </li>
          <li>Полиция собирается обыскать его дом.</li>
          <li>Он, наверное, не сбил этого пешехода.</li>
          <li>Не забудь включить указатель перед поворотом вправо.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I picked up the newspaper that was lying on the chair.",
            "I have noticed a serious mistake in your thesis.",
            "Hang on a minute, I’ll bring the coffee.",
            "The police are going to search his house.",
            "He can’t have knocked down this pedestrian.",
            "Don’t forget to switch on the indicator before turning right.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Объедините глаголы с соответствующими предлогами:</p>
        <p>1. knock 2. ease 3. pull 4. watch — a) out b) down c) off d) over</p>
        <p>Запишите полученные таким образом глаголы рядом с их русским переводом:</p>
        <ul>
          <li>сбить — ______</li>
          <li>уменьшать — ______</li>
          <li>съехать на обочину — ______</li>
          <li>остерегаться — ______</li>
        </ul>
        <HomeworkAnswers
          items={[
            "1b. knock down - сбить",
            "2c. ease off - уменьшать",
            "3d. pull over - съехать на обочину",
            "4a. watch out - остерегаться",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
