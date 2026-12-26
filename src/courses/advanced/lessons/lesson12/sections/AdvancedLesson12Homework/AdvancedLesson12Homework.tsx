import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson12Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 12</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>It goes without saying that we won't leave her now.</li>
          <li>He claims he always says his prayers in the evening.</li>
          <li>His ownership of the property is more than doubtful.</li>
          <li>My husband was badly hurt, to say nothing of the damage to the car.</li>
          <li>What would you say to getting together at my place tomorrow?</li>
          <li>I can hardly believe that pet owners are less prone to heart disease.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Само собой разумеется, что мы её сейчас не оставим.",
            "Он утверждает, что всегда молится вечером.",
            "Его право собственности на это имущество более чем сомнительно.",
            "Мой муж сильно пострадал, не говоря уже о повреждении машины.",
            "Что бы ты сказал, если бы мы собрались завтра у меня?",
            "Мне с трудом верится, что владельцы домашних животных менее подвержены болезням сердца.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
          которыми Вы познакомились в последних уроках:
        </p>
        <ol>
          <li>Приходи на обед, скажем, в два часа.</li>
          <li>Известен ли тебе химический состав этих соединений?</li>
          <li>
            Вероятно, эта известная фармацевтическая фирма вскоре выставит на продажу новый
            препарат.
          </li>
          <li>
            Я полагаю, что это изобретение может считаться переломом в лечении болезней сердца.
          </li>
          <li>Необходимы ли сейчас профилактические исследования в медицине?</li>
          <li>Он сказал, что мы должны будем писать новые отчеты.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Come to dinner at, say, two o’clock.",
            "Do you know the chemical composition of these compounds?",
            "This well-known pharmaceutical company will probably put a new drug on the market soon.",
            "I believe that this invention can be regarded as a breakthrough in the treatment of heart disease.",
            "Is preventive research necessary in medicine now?",
            "He said that we would have to write new reports.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Дополните словосочетания недостающими элементами и переведите их на русский язык:</p>
        <ol>
          <li>to say the ______</li>
          <li>______ is ______ saying</li>
          <li>to say ______ of</li>
          <li>to say ______ oneself</li>
          <li>say what you ______</li>
          <li>there is ______ saying</li>
        </ol>
        <HomeworkAnswers
          items={[
            "to say the least - мягко говоря",
            "there is no saying - трудно сказать (как и в пункте 6)",
            "to say nothing of - не говоря уже о",
            "to say to oneself - сказать самому себе",
            "say what you like - говори что хочешь",
            "there is no saying - трудно сказать",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
