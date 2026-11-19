import { Group } from "@/components/common/Group/Group";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson28Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 28</h2>
      <Group>
        <p>
          28.1. Придаточные предложения в роли подлежащего. Слово <strong>it</strong> в них может
          выполнять функции подлежащего:
        </p>
        <VocabList
          items={[
            { en: "What you propose is impossible.", ru: "То, что ты предлагаешь, невозможно." },
            {
              en: "It is strange that he didn’t tell you.",
              ru: "Это странно, что он тебе не сказал.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>28.2. Придаточные предложения в роли дополнения:</p>
        <VocabList
          items={[
            {
              en: "She asked me what I thought of it.",
              ru: "Она спросила меня, что я об этом думаю.",
            },
            { en: "I am afraid that they saw me.", ru: "Я боюсь, что они меня увидели." },
            {
              en: "Do you think it is necessary that he should know this?",
              ru: "Ты думаешь, это необходимо, чтобы он знал это?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>28.3.1. Придаточные предложения в роли именной части сказуемого:</p>
        <VocabList
          items={[
            {
              en: "She is what she has always wanted to be.",
              ru: "Она является такой, какой она всегда хотела быть.",
            },
            {
              en: "She doesn’t look what she really is.",
              ru: "Она не выглядит такой, какой есть на самом деле.",
            },
          ]}
        />

        <p>2.</p>
        <VocabList
          items={[
            { en: "You may call it what you like.", ru: "Ты можешь называть это так, как хочешь." },
            {
              en: "They left the room as they had found it.",
              ru: "Они оставили комнату такой, какой ее застали.",
            },
          ]}
        />

        <p>3.</p>
        <VocabList
          items={[
            {
              en: "The news that the fighting had stopped made us very happy.",
              ru: "Новость о том, что боевые действия прекратились, сделала нас очень счастливыми.",
            },
            {
              en: "There is no doubt that she will recover.",
              ru: "Нет сомнений, что она поправится.",
            },
            {
              en: "The idea that children should be seen but not heard is considered old-fashioned now.",
              ru: "(Та) Мысль, что детей должно быть видно, но не слышно, сейчас считается старомодной.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          28.4. Группа прилагательных и образованные от них существительные с суффиксом{" "}
          <strong>-ity</strong>:
        </p>
        <VocabList
          items={[
            { en: "vain", ru: "vanity" },
            { en: "timid", ru: "timidity" },
            { en: "prosperous", ru: "prosperity" },
            { en: "fertile", ru: "fertility" },
            { en: "stupid", ru: "stupidity" },
            { en: "simple", ru: "simplicity" },
          ]}
        />
      </Group>
    </>
  );
}
