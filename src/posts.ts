import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts() {
  return (await getCollection('posts')).sort(
    (first, second) => second.data.date.localeCompare(first.data.date) || first.id.localeCompare(second.id),
  );
}

export function postHref(post: Post) {
  return `/posts/${encodeURIComponent(post.id)}/`;
}

export function tagId(tag: string) {
  return tag.replace(/[^\p{L}\p{M}\p{N}_-]/gu, (character) => `~${character.codePointAt(0)!.toString(16)}~`);
}

export function tagHref(tag: string) {
  return `/tags/${encodeURIComponent(tagId(tag))}/`;
}

export function groupByTag(posts: Post[]) {
  const groups = new Map<string, Post[]>();

  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      const group = groups.get(tag);
      if (group) {
        group.push(post);
      } else {
        groups.set(tag, [post]);
      }
    }
  }

  return [...groups].sort(([first], [second]) => first.localeCompare(second, 'zh-CN'));
}
