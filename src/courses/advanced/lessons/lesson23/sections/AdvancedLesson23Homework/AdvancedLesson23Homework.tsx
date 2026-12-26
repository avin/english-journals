import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson23Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 23</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>If you will wait a few minutes, I'll immediately get in touch with him.</li>
            <li>I've tried several times, but the car won't start.</li>
            <li>
              The president hopes to establish good diplomatic relations with all our former
              adversaries and follow the policy of non-alignment.
            </li>
            <li>He has been in office as prime minister for two years.</li>
            <li>Would you explain to me why you want to quit the job?</li>
            <li>
              Fortunately, all the attempts to assassinate the foreign minister have been
              unsuccessful.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Если Вы подождёте несколько минут, я немедленно свяжусь с ним.",
              "Я пробовал несколько раз, но машина не заводится.",
              "Президент надеется установить хорошие дипломатические отношения со всеми нашими бывшими противниками и следовать политике неприсоединения.",
              "Он находится на посту премьер-министра два года.",
              "Не объясните ли Вы мне, почему хотите уйти с работы?",
              "К счастью, все попытки убить министра иностранных дел были безуспешными.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>Не будете ли Вы так добры, чтобы позвонить шефу и сказать ему о нашем решении?</li>
            <li>Государственный переворот кажется неизбежным.</li>
            <li>Он страдает от частой зубной боли.</li>
            <li>
              Я думаю, что ваше отношение к проблеме политических заключенных не служит нашему делу.
            </li>
            <li>Мне кажется, что этот союз вскоре распадется.</li>
            <li>
              Международная конференция на высшем уровне, которая через две недели должна состояться
              в Москве, будет посвящена проблемам международного экономического сотрудничества.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Would you be so kind as to phone the boss and tell him about our decision?",
              "A coup d’état seems inevitable.",
              "He suffers from frequent toothache.",
              "I think that your attitude to the problem of political prisoners doesn’t serve our cause.",
              "It seems to me that this alliance will soon break up.",
              "The international summit conference which is to be held in Moscow in two weeks will be devoted to the problems of international economic cooperation.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в следующих предложениях:</p>
          <ol>
            <li>Why not to go to the cinema?</li>
            <li>Yesterday morning my car won't start.</li>
            <li>The meeting will hold in Japan.</li>
            <li>He used to travelled to Spain ten times a year.</li>
            <li>When I was young, I would have a big car.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Why not go to the cinema?",
              "Yesterday morning my car wouldn’t start.",
              "The meeting will be held in Japan.",
              "He used to travel to Spain ten times a year.",
              "When I was young, I used to have a big car.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
