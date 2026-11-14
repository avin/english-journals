import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson31Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 31</h2>
      <Group>
        <p>31.1 Повторение некоторых аспектов страдательного залога:</p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "They gave him a computer.", en2: "He was given a computer." },
            { en: "His parent promised him a bike.", en2: "He was promised a bike." },
            {
              en: "It is expected he’ll pass the exam.",
              en2: "He is expected to pass the exam.",
            },
            {
              en: "It is believed that he is likely to remain in power.",
              en2: "He is believed to be likely to remain in power.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>31.2 Повторение согласования времен в косвенной речи:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We were all wondering why he still hadn’t come.",
              ru: "Все мы гадали, почему он еще не приходит.",
            },
            {
              en: "They wanted to know how long he had been absent.",
              ru: "Они хотели знать, как долго он отсутствовал.",
            },
            {
              en: "He said he had never met this man.",
              ru: "Он сказал, что никогда не встречал этого мужчину.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          31.3 Повторение некоторых союзов, используемых во временных придаточных предложениях: as,
          by the time, whenever, when и until:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "By the time he arrives we’ll be ready.",
              ru: "Когда он приедет, мы будем готовы.",
            },
            {
              en: "As he grew richer he met more and more people.",
              ru: "По мере того как он богател, он встречал все больше и больше людей.",
            },
            {
              en: "When I’ve graduated from the university I’ll get a well-paid job at this lawyer’s office.",
              ru: "После окончания университета я получу хорошо оплачиваемую работу в этом юридическом офисе.",
            },
            { en: "He won’t come until tomorrow.", ru: "Он приедет только завтра." },
            {
              en: "Whenever I am at his place there’s always an accident.",
              ru: "Когда бы я не был у него в квартире, всегда случается какое-то происшествие.",
            },
          ]}
        />
      </Group>
    </>
  );
}
