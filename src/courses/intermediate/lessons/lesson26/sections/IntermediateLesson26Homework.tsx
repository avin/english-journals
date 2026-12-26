import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson26Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 26</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Since they have stopped playing, it’s no use staying here.</li>
            <li>The phone rang again soon after she hung up.</li>
            <li>Be careful when you go swimming in the sea.</li>
            <li>Don’t always go where other people try to lead you.</li>
            <li>Did you have any trouble with the foreign money?</li>
            <li>As soon as they saw him, they stopped laughing.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Раз они перестали играть, нет смысла здесь оставаться.",
              "Телефон снова зазвонил вскоре после того, как она повесила трубку.",
              "Будь осторожен, когда идёшь плавать в море.",
              "Не всегда иди туда, куда пытаются вести тебя другие люди.",
              "У тебя были какие-нибудь трудности с иностранными деньгами?",
              "Как только они его увидели, они перестали смеяться.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский:</p>
          <ol>
            <li>Подожди, пока я проверю шины.</li>
            <li>Иди, куда хочешь; я тебя не задержу.</li>
            <li>Подожди, пока высохнут твои вещи.</li>
            <li>Как только самолет взлетел, их атаковали.</li>
            <li>Вытри ноги, потом входи.</li>
            <li>В то утро я не получил никакой почты.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Wait until I have checked the tyres.",
              "Go where you like; I won’t keep you.",
              "Wait until your things have dried.",
              "No sooner had the plane taken off than they were attacked.",
              "Wipe your feet, then come in.",
              "I got no mail that morning.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в каждом предложении:</p>
          <ol>
            <li>Did you had dinner alone?</li>
            <li>He waited untill it had grown dark.</li>
            <li>No sooner we had seen it than we left.</li>
            <li>We haven’t saw you since you stayed with us last year.</li>
            <li>Whereever he goes, he makes people happy.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Did you have dinner alone?",
              "He waited until it had grown dark.",
              "No sooner had we seen it than we left.",
              "We haven’t seen you since you stayed with us last year.",
              "Wherever he goes, he makes people happy.",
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
