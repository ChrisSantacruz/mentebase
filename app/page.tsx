import { getHomeData } from "@/lib/youtube";
import { Hero } from "@/features/home/hero";
import { StatsBar } from "@/features/home/stats-bar";
import { LatestConversation } from "@/features/home/latest-conversation";
import { Topics } from "@/features/home/topics";
import { PersonalityTest } from "@/features/home/personality-test";
import { TwoVoices } from "@/features/home/two-voices";
import { Episodes } from "@/features/home/episodes";
import { Subscribe } from "@/features/home/subscribe";

/** ISR — refresh live channel/video stats hourly. */
export const revalidate = 3600;

export default async function Page() {
  const { channel, videos, categories } = await getHomeData();
  const latest = videos[0];

  return (
    <>
      <Hero latest={latest} />
      <StatsBar channel={channel} />
      <LatestConversation video={latest} />
      <Topics categories={categories} />
      <PersonalityTest />
      <TwoVoices />
      <Episodes videos={videos} />
      <Subscribe channel={channel} />
    </>
  );
}
