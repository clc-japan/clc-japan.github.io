// 原稿(src/content/<年>/ の .md ファイル)の項目と書き方を定義します。
// 項目が足りない・URLの形が違うなどの場合、ビルドがエラーになり公開されません。
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 空欄 "" か、URL */
const optionalUrl = z.union([z.literal(''), z.url()]).default('');
/** 空欄 "" か、/ で始まるサイト内のパス */
const optionalPath = z.union([z.literal(''), z.string().startsWith('/')]).default('');
/** 2027-01-23T10:00:00+09:00 の形の日時 */
const isoDateTime = z.iso.datetime({ offset: true });

/** src/content/2027/index.md → id "2027" */
const yearId = ({ entry }: { entry: string }) => entry.split('/')[0]!;

const events = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content', generateId: yearId }),
  schema: z.object({
    // トップ(ヒーロー)
    title: z.string(),
    date_badge: z.string(),
    theme_en: z.string(),
    theme_ja: z.string(),
    og_image: optionalPath,
    og_image_alt: z.string().default(''),
    lead: z.string(),

    // 動画
    video_youtube_id: z.string().default(''),
    video_file: optionalPath,
    video_poster: optionalPath,
    video_title: z.string(),
    video_caption: z.string().default(''),

    // このカンファレンスについて
    about: z.array(
      z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
      }),
    ),

    // 開催概要
    datetime: z.string(),
    start_date: isoDateTime,
    end_date: isoDateTime,
    venue: z.string(),
    access: z.string(),
    map_url: optionalUrl,
    capacity: z.string(),
    fee: z.string(),
    fee_note: z.string().default(''),
    party: z.string(),
    record: z.string(),
    organizer: z.string(),

    // 大切にしていること
    values: z.array(z.object({ title: z.string(), text: z.string() })),

    // プログラム
    program: z.array(
      z.object({
        time: z.string(),
        title: z.string(),
        note: z.string().default(''),
      }),
    ),

    // 分科会
    tracks: z.array(
      z.object({
        title: z.string(),
        summary: z.string(),
        // 話題提供者。空 [] のあいだは「調整中」と表示します。
        speakers: z.array(z.object({ name: z.string(), affiliation: z.string().default('') })).default([]),
      }),
    ),

    // 申し込み・お問い合わせ
    apply_url: optionalUrl,
    cancel: z.string(),
    contact_url: optionalUrl,
  }),
});

const privacy = defineCollection({
  loader: glob({ pattern: '*/privacy.md', base: './src/content', generateId: yearId }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.string().optional(),
  }),
});

export const collections = { events, privacy };
