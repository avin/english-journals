import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson27Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 27</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>That month there had been few burglaries.</li>
          <li>She saw that they had broken a leg of her new chair.</li>
          <li>I didn’t know that last week they had lived there for a year.</li>
          <li>They would arrest him as soon as they had found sufficient evidence.</li>
          <li>At the police-station they asked us if there had been witnesses.</li>
          <li>Crimes are getting more and more violent.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "В том месяце было мало краж со взломом.",
            "Она увидела, что они сломали ножку её нового стула.",
            "Я не знал, что на прошлой неделе исполнился год, как они там живут.",
            "Они собирались арестовать его, как только найдут достаточно доказательств.",
            "В полицейском участке нас спросили, были ли свидетели.",
            "Преступления становятся всё более и более жестокими.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Преступник сказал, что не испытывал угрызений совести после грабежа.</li>
          <li>Они уже давно жили тут, когда их дом сгорел.</li>
          <li>Он сказал, что его наказали за его плохое поведение.</li>
          <li>Они все были арестованы?</li>
          <li>Я видел, что всё упало на пол.</li>
          <li>Он сказал, что приедет, когда напишет письмо.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "The criminal said that he had felt no remorse after the robbery.",
            "They had lived here for a long time when their house burnt down.",
            "He said that he had been punished for his bad behaviour.",
            "Were they all arrested?",
            "I saw that everything had fallen on the floor.",
            "He said that he would come when he had written the letter.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибки в каждом из предложений:</em>
        </p>
        <ol>
          <li>How long had they lived there when they move?</li>
          <li>Have they punished the murderor?</li>
          <li>They would left when they had had breakfast.</li>
          <li>When was he been released?</li>
          <li>Is there suficient evidence?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "How long had they lived there when they moved?",
            "Have they punished the murderer?",
            "They would leave when they had had breakfast.",
            "When was he released?",
            "Is there sufficient evidence?",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
