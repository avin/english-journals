import { Group } from "@/components/common/Group/Group";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson04Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 4</h2>
      <Group>
        <p>
          Много слов в английском языке имеет несколько значений. Перевод таких слов зависит от
          контекста, например:
        </p>
        <VocabList
          items={[
            {
              en: "call for",
              ru: "зайти за кем-то; требовать; звать; настаивать, добиваться",
            },
            { en: "recognize", ru: "узнавать, признавать; узнать" },
            {
              en: "appreciate",
              ru: "ценить, быть благодарным; полностью понимать, осознавать",
            },
            { en: "fairly", ru: "достаточно; справедливо" },
          ]}
        />
        <ul>
          <li>I&apos;ll call for you tomorrow.</li>
          <li>This type of work calls for experience.</li>
          <li>They call for higher wages.</li>
          <li>I don&apos;t recognize his achievements.</li>
          <li>I could hardly recognize her.</li>
          <li>I appreciate your work.</li>
          <li>I don&apos;t think you appreciate the situation.</li>
          <li>These goods are not fairly distributed.</li>
          <li>It&apos;s fairly difficult.</li>
        </ul>
      </Group>
    </>
  );
}
