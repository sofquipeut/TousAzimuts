import { getCollection } from 'astro:content';

// Numéros des émissions qui ont une transcription, calculé au build.
// Une seule collection fait foi : src/content/transcriptions/.
export async function getNumerosTranscriptions(): Promise<Set<number>> {
  const transcriptions = await getCollection('transcriptions');
  return new Set(transcriptions.map((t) => t.data.number));
}
