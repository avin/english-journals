import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function IntermediateLesson28Part2() {
  return (
    <>
      <h2>УРОК 28. ЧАСТЬ ВТОРАЯ</h2>
      <p>
        Упражнения этой части урока посвящены повторению правил, изученных в этом и предыдущем
        уроках.
      </p>
      <Group>
        <p>Переведите на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Suppose our neutrality is violated, what shall we do?",
              ru: "{{Допустим, наш нейтралитет будет нарушен, что мы будем делать?}}",
            },
            {
              en: "I would have done it if I had known it was necessary.",
              ru: "{{Я бы сделал это, если бы знал, что это необходимо.}}",
            },
            {
              en: "She tried to think of other things so that she wouldn’t lose her sanity.",
              ru: "{{Она старалась думать о других вещах, чтобы не потерять здравомыслие.}}",
            },
            {
              en: "They have taken these measures in order that the prosperity of the country may increase.",
              ru: "{{Они предприняли эти меры, чтобы процветание страны увеличилось.}}",
            },
            {
              en: "The fog was very dense, so that it was too dangerous to drive.",
              ru: "{{Туман был очень плотным, поэтому вести автомобиль было слишком опасно.}}",
            },
            {
              en: "The water rose so rapidly that we had to leave the house in a hurry.",
              ru: "{{Вода поднялась так быстро, что мы были вынуждены спешно покинуть дом.}}",
            },
            {
              en: "It looks as though his sanity is in doubt.",
              ru: "{{Похоже, его здравомыслие под сомнением.}}",
            },
            {
              en: "We all did as we had been ordered to do.",
              ru: "{{Мы все сделали так, как нам было приказано.}}",
            },
            {
              en: "Although the furniture was antique, it was sold at a very low price.",
              ru: "{{Несмотря на то, что мебель была антикварной, она была продана по очень низкой цене.}}",
            },
            {
              en: "He was impressed by the speech, though he wasn’t aware of the profundity of the words.",
              ru: "{{Речь произвела на него впечатление, хотя он не осознавал глубины слов.}}",
            },
            {
              en: "The soil is not so fertile as I had expected.",
              ru: "{{(Эта) Почва не такая плодородная, как я ожидал.}}",
            },
            {
              en: "The purity of the water is greater than five years ago.",
              ru: "{{Чистота воды выше, чем пять лет назад.}}",
            },
            {
              en: "As far as I know he is very dexterous.",
              ru: "{{Насколько я знаю, он очень ловкий.}}",
            },
            {
              en: "I will come with you provided you don’t do such absurd things any more.",
              ru: "{{Я пойду с тобой при условии, что ты не будешь больше делать таких абсурдных вещей.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что ты называешь его глупостью, на самом деле является чем-то другим.",
              en: "{{What you call his stupidity is in reality something else.}}",
            },
            {
              ru: "Он спросил меня, верю ли я в бессмертие.",
              en: "{{He asked me if I believed in immortality.}}",
            },
            {
              ru: "Я думаю, что чистота этой воды приведет к тому, что много видов рыбы вернется в эту реку.",
              en: "{{I think that the purity of this water will make many kinds of fish return to this river.}}",
            },
            {
              ru: "Я знаю, как можно объяснить строгость того учителя.",
              en: "{{I know how that teacher’s severity can be accounted for.}}",
            },
            {
              ru: "Он боится, что его недомогания вскоре помешают ему ходить. *(досл. перевод)*",
              en: "{{He is afraid that his infirmities will soon prevent him from walking.}}",
            },
            {
              ru: "Она считала необходимым сказать ему, что он был очень застенчивым.",
              en: "{{She thought it necessary to tell him he was very timid.}}",
            },
            {
              ru: "Конечно, это не было тем, о чем мы договорились раньше.",
              en: "{{Of course that was not what we had agreed earlier.}}",
            },
            {
              ru: "Он называл меня так, как мне совсем не нравилось.",
              en: "{{He called me what I didn’t like to be called at all.}}",
            },
            {
              ru: "Они сделали дом таким, каким я всегда представлял, что он однажды будет.",
              en: "{{They have made the house what I have always imagined it would be one day.}}",
            },
            {
              ru: "На вопрос, как мы передвинем (этот) тяжелый книжный шкаф, было нелегко ответить.",
              en: "{{The question how we would move the heavy bookcase was not easy to answer.}}",
            },
            {
              ru: "Их страх, что скоро начнется дождь, был необоснованным.",
              en: "{{Their fear that it would soon start raining was unfounded.}}",
            },
            {
              ru: "Известие, что плотность тумана будет увеличиваться, заставило меня остаться дома.",
              en: "{{The news that the density of the fog would increase made me stay at home.}}",
            },
            {
              ru: "Мысль, что он может где-то лежать раненый, не давала ей спать всю ночь.",
              en: "{{The thought that he might lie injured somewhere kept her awake all night.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
