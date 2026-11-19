import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson04Part2() {
  return (
    <>
      <h2>УРОК 4. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Упражнения на этой странице и на следующей обобщают новый материал уроков 3 и 4.</p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты помнишь, не правда ли?", en: "{{You remember, don’t you?}}" },
            {
              ru: "Об этом знали все, кроме него.",
              en: "{{Everyone except himself knew that.}}",
            },
            {
              ru: "Эта машина прекрасная. Я думаю, она стоит всех тех денег.",
              en: "{{The car is beautiful. I think she is worth all that money.}}",
            },
            {
              ru: "Ласки больше нет. Разве ты не видел, как она убежала?",
              en: "{{The weasel has gone. Didn’t you see it running away?}}",
            },
            {
              ru: "Ему не нравятся кролики, как и мне.",
              en: "{{He doesn’t like rabbits, and neither do I.}}",
            },
            {
              ru: "Что это за птица? - Это воробей.",
              en: "{{What kind of bird is that? - It’s a sparrow.}}",
            },
            {
              ru: "Я не смирюсь с тем, что в доме есть муравьи.",
              en: "{{I will not resign myself to having ants in the house.}}",
            },
            {
              ru: "Вот Мэри. У нее для тебя письмо.",
              en: "{{Here is Mary. She has a letter for you.}}",
            },
            {
              ru: "Кто они? - Это Генри и его дети.",
              en: "{{Who are they? - It is Henry and his children.}}",
            },
            {
              ru: "Коза на пастбище. Теперь ей уже пять лет.",
              en: "{{The goat is in the pasture. She is five years old now.}}",
            },
            {
              ru: "Ты можешь это сделать, если постараешься.",
              en: "{{You can do it if you try.}}",
            },
            {
              ru: "Он гордится тем, что у него три дома.",
              en: "{{He prides himself on having three houses.}}",
            },
            { ru: "Ты уже видел лис?", en: "{{Have you seen the foxes yet?}}" },
            { ru: "Ты должен только попросить.", en: "{{You only have to ask.}}" },
            { ru: "Они часто просыпают?", en: "{{Do they often oversleep?}}" },
            {
              ru: "Выдры живут в той канаве.",
              en: "{{The otters live in that ditch.}}",
            },
            {
              ru: "Кто тот человек вдали? - Я думаю, это носильщик.",
              en: "{{Who is that man in the distance? - I think he is a porter.}}",
            },
          ]}
        />
        <p>В каждое английское предложение вставьте пропущенные слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы знаете, сколько стоит проезд до Львова?",
              en: "Do you know what the {{fare}} to Lvov is?",
            },
            {
              ru: "Вы можете этим воспользоваться только в чрезвычайной ситуации.",
              en: "You can {{avail yourself of}} it only in an {{emergency}}.",
            },
            {
              ru: "Скажите им, что есть небольшая задержка. Они поймут.",
              en: "Tell them there is a {{brief}} delay. They will understand.",
            },
            {
              ru: "Это в (этом) письме перед тобой.",
              en: "It is in the letter in front of {{you}}.",
            },
            {
              ru: "Они ограничились покупкой маленькой машины.",
              en: "They {{confined themselves to}} buying a small car.",
            },
            {
              ru: "А как насчет собаки? Мы ее не можем взять с собой.",
              en: "What about the dog? We can’t take her with {{us}}.",
            },
            {
              ru: "На этой высоте мало воздуха.",
              en: "At this {{altitude}} there is little air.",
            },
            {
              ru: "Мне нравится этот двигатель. Он очень надежен.",
              en: "I like this engine. {{It}} is very reliable.",
            },
            {
              ru: "Спросите в справочном бюро. Они Вам покажут.",
              en: "{{Ask}} at the inquiry office. They will show you.",
            },
            {
              ru: "Он должен смириться со стоянием в очереди.",
              en: "He has to {{resign}} himself to standing in a {{queue}}.",
            },
            {
              ru: "Это животное похоже на собаку. Я думаю, это волк.",
              en: "This animal looks like a dog. I think {{it}} is a wolf.",
            },
            {
              ru: "Письмо было адресовано его жене и ему.",
              en: "The letter was addressed to his wife and {{himself}}.",
            },
            {
              ru: "Вы можете остановиться у меня. Я не возражаю.",
              en: "You can {{stay}} with {{me}}. I don’t {{mind}}.",
            },
            {
              ru: "Я узнаю тех животных. Это - барсуки.",
              en: "I recognise those animals. {{They}} are {{badgers}}.",
            },
            {
              ru: "Я летаю на этом вертолете каждый день. Он очень быстрый.",
              en: "I fly this helicopter every day. {{She}} is very fast.",
            },
            {
              ru: "Все, кроме меня, наслаждались видом.",
              en: "Everyone but {{myself}} was enjoying the {{view}}.",
            },
            {
              ru: "Этот самолет может взлетать вертикально.",
              en: "This plane can take off {{vertically}}.",
            },
          ]}
        />
      </Group>
    </>
  );
}
