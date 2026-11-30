import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson26Part2() {
  return (
    <>
      <h2>УРОК 26. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Вернёмся к упражнению на выработку правильной английской интонации. Просим обратить особое
          внимание на расстановку ударений в предложении. Читайте вслух:
        </p>
        <p>
          The weather matters much more to people who work on farms than to people who live in towns
          and cities.
          <br />
          Favourable weather is necessary for a good crop.
          <br />
          Sometimes it is too dry and at other times it is too wet.
          <br />
          There also has to be enough sunshine.
          <br />
          If it is too cold for too long the crop will not grow fast enough.
          <br />
          But we know that farmers are not easily satisfied, whatever weather we get.
          <br />
          For city people the weather is something to talk about every day.
          <br />
          When people meet, even if it is for the first time, they talk about the weather.
          <br />
          And of course they are glad when they can sit in the sun during their break.
          <br />
          Sometimes the weather can give us beautiful things to look at.
          <br />
          Lightning can be very impressive, but it also scares some people.
          <br />
          Is there anybody who doesn't enjoy looking at a rainbow? And what about a beautiful
          sunset?
          <br />
          Even a thunderstorm or a shower can be beautiful in its own way.
          <br />
          Whatever way you look at it, the best thing is to be satisfied with the weather, because
          there is nothing we can do to change it.
        </p>
      </Group>
      <Group>
        <p>
          В конце этой учебной тетради упражнение на повторение всего материала. Переведите на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что ты говоришь, не может быть правдой.",
              en: "{{What you say cannot be true.}}",
            },
            {
              ru: "Завтра они уезжают в Киев.",
              en: "{{They are leaving for Kyiv tomorrow.}}",
            },
            { ru: "Она может содержать себя?", en: "{{Can she support herself?}}" },
            {
              ru: "Они сами посадили этот картофель.",
              en: "{{They planted these potatoes themselves.}}",
            },
            {
              ru: "Я собираюсь остаться здесь на неделю.",
              en: "{{I am going to stay here for a week.}}",
            },
            {
              ru: "Он всегда говорит о своей быстрой машине.",
              en: "{{He is always talking about his fast car.}}",
            },
            {
              ru: "Что бы ты ни сказал, это ничего не изменит.",
              en: "{{Whatever you say, it will not change anything.}}",
            },
            {
              ru: "Это что-то, чего я никогда раньше не видел.",
              en: "{{This is something that I have never seen before.}}",
            },
            {
              ru: "Люди, которые читают книги, многому научатся.",
              en: "{{People who read books will learn a lot.}}",
            },
            {
              ru: "Он везёт меня домой сегодня вечером.",
              en: "{{He is driving me home tonight.}}",
            },
            {
              ru: "Только бы погода переменилась!",
              en: "{{If only the weather would change!}}",
            },
            {
              ru: "Они предложили сами убрать рожь.",
              en: "{{They offered to harvest the rye themselves.}}",
            },
            {
              ru: "Когда Вы собираетесь стричь овец?",
              en: "{{When are you going to shear the sheep?}}",
            },
            {
              ru: "Она всегда убирает свою комнату!",
              en: "{{She is always cleaning her room!}}",
            },
            { ru: "Я сама это видела.", en: "{{I have seen it myself.}}" },
            {
              ru: "Это единственная зерновая культура, которая уже складирована.",
              en: "{{This is the only crop that has already been stored.}}",
            },
            {
              ru: "Какие бы семена ты ни использовал, погода должна будет быть благоприятной.",
              en: "{{Whatever seed you use, the weather will have to be favourable.}}",
            },
            {
              ru: "Это самая мягкая погода, которая у нас была за долгое время.",
              en: "{{This is the mildest weather that we have had in a long time.}}",
            },
            {
              ru: "Грызуны едят много зерновых.",
              en: "{{The rodents eat a lot of corn.}}",
            },
            {
              ru: "Люди, которые живут за городом, здоровее?",
              en: "{{Are people who live in the country healthier?}}",
            },
            {
              ru: "Самые вредные животные, которых мы знаем, - крысы.",
              en: "{{The most harmful animals that we know are rats.}}",
            },
            {
              ru: "Животноводческое хозяйство всё ещё выгодно?",
              en: "{{Is cattle farming still profitable?}}",
            },
            {
              ru: "Скот страдает от (досл.: сырого) холода.",
              en: "{{The cattle are suffering from the raw cold.}}",
            },
            {
              ru: "Это пастбище намного мокрее, чем нужно.",
              en: "{{This pasture is much too wet.}}",
            },
            {
              ru: "Есть что-нибудь, что было повреждено градом?",
              en: "{{Is there anything that has been damaged by the hailstones?}}",
            },
            {
              ru: "Почему вдоль сельской дороги (стоят) живые изгороди?",
              en: "{{Why are there hedges along the country lane?}}",
            },
            {
              ru: "Много старых людей умерло в период сильной жары.",
              en: "{{Many old people died during the heatwave.}}",
            },
            { ru: "Овцы уже острижены?", en: "{{Have the sheep been shorn yet?}}" },
            {
              ru: "Это что-то, что не кажется возможным.",
              en: "{{This is something that doesn't seem to be possible.}}",
            },
            {
              ru: "Это поле не принесло ничего, что можно продать.",
              en: "{{This field has yielded nothing that can be sold.}}",
            },
            {
              ru: "Мы слышали гром, грохочущий вдали.",
              en: "{{We heard the thunder rumbling in the distance.}}",
            },
            {
              ru: "Они продолжали сбор урожая в сумерках.",
              en: "{{They went on harvesting in the twilight.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
