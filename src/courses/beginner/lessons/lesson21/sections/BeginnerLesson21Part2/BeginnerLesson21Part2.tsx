import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
import { Lesson21Continuation } from "@/courses/beginner/lessons/lesson21/sections/Lesson21Continuation";

export function BeginnerLesson21Part2() {
  return (
    <>
      <h2>УРОК 21. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          А теперь поговорим об автомобилях и обо всем, что с ними связано. Познакомьтесь с новыми
          словами:
        </p>
        <VocabList
          items={[
            { en: "engine", ru: "двигатель" },
            { en: "petrol", ru: "бензин" },
            { en: "litre", ru: "литр" },
            { en: "oil", ru: "масло" },
            { en: "battery", ru: "батарея, аккумулятор" },
            { en: "trouble", ru: "неисправность" },
            { en: "lorry", ru: "грузовая машина" },
            { en: "mechanic", ru: "механик, монтёр" },
            { en: "tyre", ru: "шина, покрышка" },
            { en: "brake", ru: "тормоз" },
            { en: "indicator", ru: "счётчик, показатель, датчик, индикатор" },
            { en: "breakdown van", ru: "техпомощь (машина)" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте слова еще раз, стараясь запомнить их значение:</p>
        <VocabList
          items={[
            { en: "indicator", ru: "счётчик, показатель, датчик, индикатор" },
            { en: "battery", ru: "батарея, аккумулятор" },
            { en: "petrol", ru: "бензин" },
            { en: "breakdown van", ru: "техпомощь (машина)" },
            { en: "trouble", ru: "неисправность" },
            { en: "engine", ru: "двигатель" },
            { en: "litre", ru: "литр" },
            { en: "lorry", ru: "грузовая машина" },
            { en: "brake", ru: "тормоз" },
            { en: "mechanic", ru: "механик, монтёр" },
            { en: "tyre", ru: "шина, покрышка" },
            { en: "oil", ru: "масло" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим наши новые слова в предложениях. Не забывая о произношении, проследите за
          русским значением слов:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "What is the trouble?", ru: "В чём неисправность?" },
            { en: "Is there enough petrol?", ru: "Бензина достаточно?" },
            { en: "How many litres do you want?", ru: "Сколько литров Вы хотите?" },
            { en: "This is a heavy lorry.", ru: "Это тяжёлая грузовая машина." },
            { en: "I use a cheap kind of oil.", ru: "Я использую дешёвый вид масла." },
            {
              en: "This is a very good battery.",
              ru: "Это очень хороший аккумулятор.",
            },
            { en: "Her brother is a mechanic.", ru: "Её брат - механик." },
            { en: "You need two new tyres.", ru: "Тебе нужны две новые шины." },
            { en: "These are foreign brakes.", ru: "Это иностранные тормоза." },
            { en: "Are the indicators all right?", ru: "Индикаторы в порядке?" },
            { en: "I want to sell this engine.", ru: "Я хочу продать этот двигатель." },
            {
              en: "The breakdown van will soon be here.",
              ru: "Техпомощь скоро будет здесь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях. Самостоятельно поработайте с новыми словами.
          Не забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Пожалуйста, 10 литров.", en: "Ten {{litres}}, please." },
            {
              ru: "Где продают эти тормоза?",
              en: "Where do they sell these {{brakes}}?",
            },
            {
              ru: "У Вас две изношенные покрышки.",
              en: "You have two worn {{tyres}}.",
            },
            {
              ru: "Я не знаю, в чём неисправность.",
              en: "I don’t know what the {{trouble}} is.",
            },
            { ru: "Сколько стоит этот двигатель?", en: "How much is this {{engine}}?" },
            {
              ru: "Она водит машину техпомощи.",
              en: "She drives a {{breakdown}} van.",
            },
            {
              ru: "Вам нужен другой вид масла.",
              en: "You need another kind of {{oil}}.",
            },
            {
              ru: "Где мы можем припарковать эти грузовые машины?",
              en: "Where can we park these {{lorries}}?",
            },
            {
              ru: "Бензин в этой стране дорогой.",
              en: "{{Petrol}} is expensive in this country.",
            },
            {
              ru: "Этот аккумулятор неисправен.",
              en: "This {{battery}} is out of order.",
            },
            {
              ru: "Есть механик, чтобы мне помочь?",
              en: "Is there a {{mechanic}} to help me?",
            },
            { ru: "Используй индикаторы!", en: "Use the {{indicators}}!" },
          ]}
        />
      </Group>
      <Lesson21Continuation />
    </>
  );
}
