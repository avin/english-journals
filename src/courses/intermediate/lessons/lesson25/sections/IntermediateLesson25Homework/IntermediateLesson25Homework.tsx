import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson25Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 25</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>A man with a clean-shaven face told us the situation was rather hopeless.</li>
            <li>We don’t stock silk shirts.</li>
            <li>On Sundays they worshipped in the village church.</li>
            <li>The leaden sky warned us that a thunderstorm was coming.</li>
            <li>The enemy planes were ready to take off from their aircraft carriers.</li>
            <li>Are you sure this wooden bridge is strong enough to bear the heavy lorries?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Мужчина с гладко выбритым лицом сказал нам, что положение довольно безнадёжное.",
              "У нас нет в продаже шёлковых рубашек.",
              "По воскресеньям они молились в деревенской церкви.",
              "Свинцовое небо предупреждало нас, что приближается гроза.",
              "Вражеские самолёты были готовы взлететь со своих авианосцев.",
              "Ты уверен, что этот деревянный мост достаточно прочный, чтобы выдержать тяжёлые грузовики?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Я принес что-то для тебя в этой пластиковой сумке.</li>
            <li>Дети хотели сидеть у окна.</li>
            <li>Это наша золотая возможность для получения повышения.</li>
            <li>Был ли ты когда-нибудь в лондонском театре?</li>
            <li>Эти мои родственники всегда просили денег. (раздражение)</li>
            <li>Будешь ли ты присутствовать на нашей серебряной свадьбе?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I have brought something for you in this plastic bag.",
              "The children wanted to sit by the window.",
              "This is our golden opportunity to get promotion.",
              "Have you ever been to a London theatre?",
              "These relatives of mine were always asking for money.",
              "Will you be present at our silver wedding?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом предложении:</p>
          <ol>
            <li>How much did you pay for this watch gold?</li>
            <li>I need a pair of woollen sock to keep my feet warm.</li>
            <li>You can tell by his face that he is drunken.</li>
            <li>I think it’s hopeles.</li>
            <li>This brazen lamp was used on a ship a long time ago.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "How much did you pay for this gold watch?",
              "I need a pair of woollen socks to keep my feet warm.",
              "You can tell by his face that he is drunk.",
              "I think it’s hopeless.",
              "This brass lamp was used on a ship a long time ago.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
