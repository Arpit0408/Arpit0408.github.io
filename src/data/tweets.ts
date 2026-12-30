import { getTweet, type Tweet } from "react-tweet/api";
import { data } from "./data";

const tweetId = (url: string) => url.match(/\/status\/(\d+)/)?.[1];

const handle = data.socialLinks.twitter.split("/").pop()?.toLowerCase();

// Tweet IDs are Twitter "snowflakes": the high bits are the post timestamp, so
// sorting IDs numerically sorts tweets by date without fetching anything.
export const getTweetIdsNewestFirst = () =>
  data.tweets
    .map(tweetId)
    .filter((id): id is string => Boolean(id))
    .sort((a, b) => (BigInt(b) > BigInt(a) ? 1 : -1));

// Fetches every listed tweet, skipping missing/deleted ones. X's syndication API sometimes
// refuses requests (403/429) for a while. If every fetch fails at runtime, throw: an ISR
// revalidation that throws keeps serving the last good page, where returning [] would cache an
// empty carousel for the whole revalidate window. At build time there is no earlier page to keep,
// so return what we have rather than fail the deploy.
const fetchListedTweets = async (): Promise<Tweet[]> => {
  const ids = getTweetIdsNewestFirst();
  const failures: string[] = [];
  const tweets = (
    await Promise.all(
      ids.map((id) =>
        getTweet(id, { next: { revalidate: 21600 } }).catch((error: unknown) => {
          failures.push(`${id}: ${error instanceof Error ? error.message : String(error)}`);
          return undefined;
        }),
      ),
    )
  ).filter((tweet): tweet is Tweet => Boolean(tweet));

  if (failures.length) console.error(`[tweets] ${failures.length}/${ids.length} fetches failed\n${failures.join("\n")}`);
  if (ids.length && failures.length === ids.length && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("[tweets] every tweet fetch failed; keeping the previously generated page");
  }
  return tweets;
};

export interface ContentHighlights {
  topTweets: Tweet[];
  posts: number;
  likes: number;
  replies: number;
}

// Fetches every listed tweet (cached alongside the page), ranks them by likes, and sums the
// stats. Totals only count my own posts, so a friend's tweet I'm featured in doesn't inflate them.
export const getContentHighlights = async (top = 4): Promise<ContentHighlights> => {
  const tweets = await fetchListedTweets();

  const mine = tweets.filter((tweet) => tweet.user.screen_name.toLowerCase() === handle);

  return {
    topTweets: [...tweets].sort((a, b) => b.favorite_count - a.favorite_count).slice(0, top),
    posts: data.tweets.length,
    likes: mine.reduce((sum, tweet) => sum + tweet.favorite_count, 0),
    replies: mine.reduce((sum, tweet) => sum + (tweet.conversation_count ?? 0), 0),
  };
};

// Every listed tweet, most liked first (for the bento content carousel). Missing/deleted ones are skipped.
export const getAllTweets = async (): Promise<Tweet[]> =>
  (await fetchListedTweets()).sort((a, b) => b.favorite_count - a.favorite_count);
