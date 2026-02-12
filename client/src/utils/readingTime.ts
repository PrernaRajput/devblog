export const getReadingTime = (text: string) =>
  Math.ceil(text.split(" ").length / 200);
