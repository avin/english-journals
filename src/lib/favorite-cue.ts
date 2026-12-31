let context: AudioContext | undefined;

/** Короткий сигнал о добавлении пары в избранное. */
export function playFavoriteCue() {
  context ??= new AudioContext();
  void context.resume().catch(console.error);

  const start = context.currentTime;
  for (const [index, frequency] of [880, 1320].entries()) {
    const from = start + index * 0.07;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, from);
    gain.gain.linearRampToValueAtTime(0.2, from + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, from + 0.12);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(from);
    oscillator.stop(from + 0.12);
  }
}
