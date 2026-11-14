import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson02Part2() {
  return (
    <>
      <h2>УРОК 2. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Следующие упражнения закрепляют материал уроков 1 и 2. Переведите с русского на
          английский. Используйте красный фильтр:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Давайте купим испанскую машину для разнообразия.",
              en: "{{Let’s buy a Spanish car for a change.}}",
            },
            {
              ru: "Как жаль, что осталось только полбутылки!",
              en: "{{What a pity that there is only half a bottle left!}}",
            },
            {
              ru: "Он хочет свитер без воротника.",
              en: "{{He wants a jersey without a collar.}}",
            },
            {
              ru: "У нас был такой доброжелательный экипаж.",
              en: "{{Such a kind crew we had.}}",
            },
            {
              ru: "В Швейцарии вы платите полцены за такие часы.",
              en: "{{In Switzerland you pay half the price for that watch.}}",
            },
            {
              ru: "Она работает машинисткой в бюро путешествий.",
              en: "{{She works at the travel agency as a typist.}}",
            },
            {
              ru: "В этом году они проводят каникулы в Испании.",
              en: "{{They are spending their holidays in Spain this year.}}",
            },
            {
              ru: "Авиалайнер летает в Финляндию четыре раза в неделю.",
              en: "{{There is an airliner to Finland four times a week.}}",
            },
            {
              ru: "Она интересуется историей Норвегии.",
              en: "{{She takes an interest in Norwegian history.}}",
            },
            {
              ru: "Коммивояжеры всегда спешат.",
              en: "{{Commercial travellers are always in a hurry.}}",
            },
            {
              ru: "Большинство людей боится смерти.",
              en: "{{Most people are afraid of death.}}",
            },
            {
              ru: "Я всегда зарабатывал на жизнь как водитель.",
              en: "{{I have always earned a living as a driver.}}",
            },
            {
              ru: "Зависть не сделает тебя счастливее.",
              en: "{{Envy will not make you happier.}}",
            },
            {
              ru: "Цены больше не будут подниматься.",
              en: "{{Prices will rise no more.}}",
            },
            {
              ru: "Я не могу решить, что делать с двуспальной кроватью.",
              en: "{{I am at a loss what to do with a double bed.}}",
            },
            {
              ru: "Вы еще не обменялись рукопожатием с этими англичанами.",
              en: "{{You have not shaken hands with those Englishmen yet.}}",
            },
            {
              ru: "Она громко сказала, что у нее появился аппетит.",
              en: "{{She said in a loud voice that she had an appetite.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте пропущенные слова в следующие английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мне всегда нравился фарфор.", en: "I have always liked {{china}}." },
            {
              ru: "Ребенок получил велосипед в подарок.",
              en: "The child got a bicycle {{for a present}}.",
            },
            {
              ru: "Вы можете использовать то ведро как сиденье. (Можете сесть на это ведро.)",
              en: "You can use that bucket {{as a seat}}.",
            },
            {
              ru: "У этой церкви есть башня без часов.",
              en: "The church has a tower {{without a clock}}.",
            },
            { ru: "Как вы спешите!", en: "{{What a hurry}} you are in!" },
            {
              ru: "Из самолета нам было видно несколько финских озер.",
              en: "From the plane we could see a number of {{Finnish}} lakes.",
            },
            {
              ru: "Он останется дома, потому что у него болит голова.",
              en: "He will stay at home because he has {{a headache}}",
            },
            {
              ru: "В среднем там бывает сорок пассажиров.",
              en: "{{On an average}} there are forty passengers there.",
            },
            {
              ru: "История этой греческой деревни интересна.",
              en: "The history of this {{Greek}} village is interesting.",
            },
            {
              ru: "Проездные билеты можно купить в другой кассе.",
              en: "{{Season tickets}} can be bought at the other ticket-window.",
            },
            {
              ru: "Жизнь снова подорожала.",
              en: "{{Life}} has again become more expensive.",
            },
            {
              ru: "Принято пристегивать ремни перед приземлением.",
              en: "{{It is the}} rule to fasten your seat belts before landing.",
            },
            {
              ru: "Он покупает книги дюжинами.",
              en: "He buys books {{by the dozen}}.",
            },
            {
              ru: "Она знала, что пора было поднять тревогу.",
              en: "She knew it was time {{to give the alarm}}.",
            },
            {
              ru: "Работа была завершена, к удовлетворению механика.",
              en: "The work was finished {{to the satisfaction of}} the mechanic.",
            },
            {
              ru: "Чем скорее ты заплатишь, тем лучше.",
              en: "The sooner you pay {{the better}}.",
            },
            {
              ru: "Ты не считаешь австрийские горы красивыми?",
              en: "Don’t you think the {{Austrian}} mountains are beautiful?",
            },
            {
              ru: "Он даже заплатил бы двойную цену, чтобы посетить Ирландию.",
              en: "He would even pay {{double the price}} to visit Ireland.",
            },
          ]}
        />
      </Group>
    </>
  );
}
