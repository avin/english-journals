import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson16Part2() {
  return (
    <>
      <h2>УРОК 16. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Как обычно, эта часть урока служит для закрепления знаний, полученных в двух уроках.
          Заполните пропуски в английских предложениях соответствующими формами глагола:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не завидуйте другим людям.",
              en: "{{Don’t be}} envious of the other people.",
            },
            {
              ru: "Они останутся? -Я думаю, нет.",
              en: "Will they stay? -I {{think not}}.",
            },
            { ru: "Ей нужно это сделать?", en: "{{Does}} she {{need}} to do this?" },
            { ru: "Кто вам это сказал?", en: "Who {{told}} you that?" },
            {
              ru: "Кому не нравятся такие песни?",
              en: "Who {{doesn’t like}} this kind of song?",
            },
            {
              ru: "Пока я не заговорил с ним, он не посмотрел на меня.",
              en: "Not until I had spoken to him {{did he look}} at me.",
            },
            {
              ru: "Они не предполагали, что никогда не смогут иметь успеха.",
              en: "Little {{did they know}} that they could never succeed.",
            },
            {
              ru: "Лишь когда было слишком поздно, он вспомнил.",
              en: "Only when it was too late {{did he remember.}}",
            },
            {
              ru: "Вы должны полностью уничтожить цель.",
              en: "You {{are to}} destroy the target completely.",
            },
            {
              ru: "Мы должны их встретить на рынке.",
              en: "We {{are to}} meet them at the market.",
            },
            { ru: "Откуда ему знать?", en: "How {{is he}} to know?" },
            { ru: "Пусть он закроет дверь!", en: "{{Have}} him shut the door." },
            {
              ru: "Я отдам гладить свои рубашки.",
              en: "I will {{have}} my shirts ironed.",
            },
            {
              ru: "Я сделаю все, что необходимо.",
              en: "I {{will}} do whatever is necessary.",
            },
            { ru: "Мне сказать ей?", en: "{{Shall}} I tell her?" },
            {
              ru: "Доктор должен знать, что делать.",
              en: "A doctor {{should}} know what to do.",
            },
            {
              ru: "Сначала ты закончишь свою работу.",
              en: "You {{will}} finish your work first.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение поможет Вам проконтролировать свои знания. Внимательно переведите
          предложения на английский язык, обращая особое внимание на вспомогательные и модальные
          глаголы:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы попрощаетесь с ним в аэропорту.",
              en: "{{You will see him off at the airport.}}",
            },
            { ru: "Не зайдете на минутку?", en: "{{Won’t you come in for a minute?}}" },
            {
              ru: "Холодильник не закрывается.",
              en: "{{The refrigerator will not shut.}}",
            },
            {
              ru: "Сегодня вечером будет дождь.",
              en: "{{There will be rain tonight.}}",
            },
            {
              ru: "Зачем вам делать это за такие небольшие деньги?",
              en: "{{Why should you do it for so little money?}}",
            },
            {
              ru: "Разбуди меня, если я вдруг усну.",
              en: "{{Wake me up if I should fall asleep.}}",
            },
            {
              ru: "Это должно быть легко, так как дверь не закрыта.",
              en: "{{It should be easy because the door is not locked.}}",
            },
            {
              ru: "Соседи должны помогать друг другу.",
              en: "{{Neighbours should help each other.}}",
            },
            { ru: "Мне стереть эту пленку?", en: "{{Shall I erase this tape?}}" },
            { ru: "Ему взвесить яблоки?", en: "{{Should he weigh the apples?}}" },
            {
              ru: "Я никогда не забуду того, что Вы сделали для меня.",
              en: "{{I will never forget the things you did for me.}}",
            },
            {
              ru: "Нам починили это на прошлой неделе.",
              en: "{{We had it repaired last week.}}",
            },
            {
              ru: "Я попрошу дочь отнести их вам.",
              en: "{{I will have my daughter take them to you.}}",
            },
            {
              ru: "Механик должен знать, как заменить двигатель.",
              en: "{{A mechanic should know how to replace the engine.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
