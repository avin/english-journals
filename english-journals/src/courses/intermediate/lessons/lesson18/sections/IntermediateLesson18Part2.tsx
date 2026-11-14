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
              ru: "Он привык писать стихи по шесть часов в день.",
              en: "{{He would write poetry for six hours a day.}}",
            },
            {
              ru: "Я просил его сделать рецензию моих стихов, но он не захотел.",
              en: "{{I asked him to review my poems, but he wouldn’t.}}",
            },
            {
              ru: "Она опубликует это, что бы ни говорили критики.",
              en: "{{She will have it published no matter what the critics say.}}",
            },
            {
              ru: "Она ждёт их визита.",
              en: "{{She is looking forward to their visit.}}",
            },
            {
              ru: "Не все факты были представлены нам.",
              en: "{{Not all the facts have been revealed to us.}}",
            },
            {
              ru: "Вы ошибаетесь: он не посвящал (эту) книгу своей жене.",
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
              ru: "Они привыкли ходить на спектакль каждую неделю.",
              en: "{{They would go to see a play every week.}}",
            },
            { ru: "Кому это приписывается?", en: "{{Who is it ascribed to?}}" },
            {
              ru: "Она доверила свой багаж мне.",
              en: "{{She confided her luggage to me.}}",
            },
            {
              ru: "Меня не заботит, кто будет декламировать.",
              en: "{{I don’t care who is going to recite it.}}",
            },
            {
              ru: "Он упомянул мне, что выставка закрывается в воскресенье.",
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
          direction="ru-en"
          items={[
            {
              ru: "They will address the letter to their uncle.",
              en: "{{The letter will be addressed to their uncle.}}",
            },
            {
              ru: "I have entrusted the furniture to a friend.",
              en: "{{The furniture has been entrusted to a friend.}}",
            },
            {
              ru: "Did they report it to the police?",
              en: "{{Was it reported to the police?}}",
            },
            {
              ru: "They look upon it as good poetry.",
              en: "{{It is looked upon as good poetry.}}",
            },
            { ru: "Whom have you sent for?", en: "{{Who has been sent for?}}" },
            { ru: "What did you talk about?", en: "{{What was it talked about?}}" },
            {
              ru: "We soon lost sight of our friends.",
              en: "{{Our friends were soon lost sight of.}}",
            },
            {
              ru: "Have they taken any notice of your words?",
              en: "{{Has any notice been taken of your words?}}",
            },
            { ru: "We shall set fire to it.", en: "{{It will be set fire to.}}" },
            {
              ru: "I shall take good care of it.",
              en: "{{It will be taken good care of.}}",
            },
            {
              ru: "Nobody will lay claim to it.",
              en: "{{It will not be laid claim to (by anybody).}}",
            },
            {
              ru: "They will propose it to you.",
              en: "{{It will be proposed to you.}}",
            },
            {
              ru: "Can they explain the poem to us?",
              en: "{{Can the poem be explained to us?}}",
            },
            { ru: "They read it to all of us.", en: "{{It was read to all of us.}}" },
            {
              ru: "What shall we say to the others?",
              en: "{{What will be said to the others?}}",
            },
            {
              ru: "Who communicated this to you?",
              en: "{{By whom was this communicated to you?}}",
            },
            {
              ru: "They will introduce you to her.",
              en: "{{You will be introduced to her.}}",
            },
            {
              ru: "We have looked for it in vain.",
              en: "{{It has been looked for in vain.}}",
            },
            {
              ru: "They arrived at an agreement.",
              en: "{{An agreement was arrived at.}}",
            },
            {
              ru: "We made great fun of his hair.",
              en: "{{His hair was made great fun of.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
