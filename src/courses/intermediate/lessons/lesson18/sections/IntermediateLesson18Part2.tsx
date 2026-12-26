import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson18Part2() {
  return (
    <>
      <h2>УРОК 18. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Во второй части урока повторим весь новый материал, данный в уроках 17 и 18. Только когда
          Вы будете без ошибок выполнять данные ниже упражнения, можете переходить к выполнению
          домашнего задания.
        </p>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он обычно писал поэзию по шесть часов в день.",
              en: "{{He would write poetry for six hours a day.}}",
            },
            {
              ru: "Я просил его прорецензировать мои стихотворения, но он не захотел.",
              en: "{{I asked him to review my poems, but he wouldn’t.}}",
            },
            {
              ru: "Она добьётся публикации этого, что бы ни говорили критики.",
              en: "{{She will have it published no matter what the critics say.}}",
            },
            {
              ru: "Она с нетерпением ждёт их визита.",
              en: "{{She is looking forward to their visit.}}",
            },
            {
              ru: "Не все факты были раскрыты нам.",
              en: "{{Not all the facts have been revealed to us.}}",
            },
            {
              ru: "Вы ошибаетесь: он не посвятил (эту) книгу своей жене.",
              en: "{{You’re mistaken: he has not dedicated the book to his wife.}}",
            },
            {
              ru: "Мне следует направить его к вам?",
              en: "{{Shall I refer him to you?}}",
            },
            {
              ru: "Стыдно, что эти работы (произведения) никогда не были опубликованы.",
              en: "{{It’s a shame that these works have never been published.}}",
            },
            { ru: "Что ты им предложил?", en: "{{What have you proposed to them?}}" },
            {
              ru: "Это не было скучно. Напротив, мы в жизни не проводили время так хорошо!",
              en: "{{It wasn’t boring. On the contrary; we had the time of our lives!}}",
            },
            {
              ru: "Они обычно ходили на спектакль каждую неделю.",
              en: "{{They would go to see a play every week.}}",
            },
            { ru: "Кому это приписывается?", en: "{{Who is it ascribed to?}}" },
            {
              ru: "Она доверила свой багаж мне.",
              en: "{{She entrusted her luggage to me.}}",
            },
            {
              ru: "Меня не заботит, кто будет читать это наизусть.",
              en: "{{I don’t care who is going to recite it.}}",
            },
            {
              ru: "Он упомянул мне, что выставка будет закрыта в воскресенье.",
              en: "{{He mentioned to me that the exhibition will be closed on Sunday.}}",
            },
            {
              ru: "Оказалось, она знает мужчину, сидящего рядом с ней.",
              en: "{{She happened to know the man sitting next to her.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И последнее упражнение. Перестройте предложения в действительном залоге в пассивные
          конструкции (страдательный залог). Там, где возможно образование двух предложений, мы
          приводим одно предложение в действительном залоге:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "They will address the letter to their uncle.",
              en2: "{{The letter will be addressed to their uncle.}}",
            },
            {
              en: "I have entrusted the furniture to a friend.",
              en2: "{{The furniture has been entrusted to a friend.}}",
            },
            {
              en: "Did they report it to the police?",
              en2: "{{Was it reported to the police?}}",
            },
            {
              en: "They look upon it as good poetry.",
              en2: "{{It is looked upon as good poetry.}}",
            },
            { en: "Who have you sent for?", en2: "{{Who has been sent for?}}" },
            { en: "What did you talk about?", en2: "{{What was talked about?}}" },
            {
              en: "We soon lost sight of our friends.",
              en2: "{{Our friends were soon lost sight of.}}",
            },
            {
              en: "Have they taken any notice of your words?",
              en2: "{{Has any notice been taken of your words?}}",
            },
            { en: "We will set fire to it.", en2: "{{It will be set fire to.}}" },
            {
              en: "I will take good care of it.",
              en2: "{{It will be taken good care of.}}",
            },
            {
              en: "Nobody will lay claim to it.",
              en2: "{{It will not be laid claim to (by anybody).}}",
            },
            {
              en: "They will propose it to you.",
              en2: "{{It will be proposed to you.}}",
            },
            {
              en: "Can they explain the poem to us?",
              en2: "{{Can the poem be explained to us?}}",
            },
            { en: "They read it to all of us.", en2: "{{It was read to all of us.}}" },
            {
              en: "What shall we say to the others?",
              en2: "{{What will be said to the others?}}",
            },
            {
              en: "Who communicated this to you?",
              en2: "{{By whom was this communicated to you?}}",
            },
            {
              en: "They will introduce you to her.",
              en2: "{{You will be introduced to her.}}",
            },
            {
              en: "We have looked for it in vain.",
              en2: "{{It has been looked for in vain.}}",
            },
            {
              en: "They arrived at an agreement.",
              en2: "{{An agreement was arrived at.}}",
            },
            {
              en: "We made great fun of his hair.",
              en2: "{{His hair was made great fun of.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
