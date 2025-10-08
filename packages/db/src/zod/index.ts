import { z } from 'zod';
import type { Prisma } from '../generated/client/client.js';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const ProgramScalarFieldEnumSchema = z.enum(['id','videoId','title','description','url','thumbnail','status','platform','scheduledStartTime','scheduledEndTime','actualStartTime','actualEndTime','concurrentViewers','viewCount','duration','talentId','createdAt','updatedAt','topicId']);

export const YouTubeChannelScalarFieldEnumSchema = z.enum(['id','channelId','customUrl','talentId','title','icon','bannerExternalUrl','url','subscriberCount','callbackUrl','createdAt','updatedAt']);

export const TalentScalarFieldEnumSchema = z.enum(['id','nameJp','nameEn','birthday','debut','icon','youtubeSubscribers','isGraduated','isGroup','createdAt','updatedAt','topicId']);

export const TalentGroupScalarFieldEnumSchema = z.enum(['id','name','icon','createdAt','updatedAt']);

export const UserScalarFieldEnumSchema = z.enum(['id','email','name','icon','locale','theme','notificationGerira','notificationGeriraMode','notificationMyoshiStartProgram','notificationMyoshiCreateProgram','createdAt','updatedAt']);

export const WebPushSubscriptionScalarFieldEnumSchema = z.enum(['id','endpoint','p256dh','auth','userId','createdAt','updatedAt']);

export const WebPushTopicScalarFieldEnumSchema = z.enum(['id','topic','createdAt','updatedAt']);

export const FavoriteTalentsOnUsersScalarFieldEnumSchema = z.enum(['userId','talentId','order']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const QueryModeSchema = z.enum(['default','insensitive']);

export const NullsOrderSchema = z.enum(['first','last']);
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// PROGRAM SCHEMA
/////////////////////////////////////////

export const ProgramSchema = z.object({
  id: z.number().int(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().nullable(),
  actualStartTime: z.coerce.date().nullable(),
  actualEndTime: z.coerce.date().nullable(),
  concurrentViewers: z.number().int().nullable(),
  viewCount: z.number().int().nullable(),
  duration: z.number().int().nullable(),
  talentId: z.number().int().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  topicId: z.string().nullable(),
})

export type Program = z.infer<typeof ProgramSchema>

/////////////////////////////////////////
// YOU TUBE CHANNEL SCHEMA
/////////////////////////////////////////

export const YouTubeChannelSchema = z.object({
  id: z.number().int(),
  channelId: z.string(),
  customUrl: z.string(),
  talentId: z.number().int().nullable(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type YouTubeChannel = z.infer<typeof YouTubeChannelSchema>

/////////////////////////////////////////
// TALENT SCHEMA
/////////////////////////////////////////

export const TalentSchema = z.object({
  id: z.number().int(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int(),
  isGraduated: z.boolean(),
  isGroup: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  topicId: z.string().nullable(),
})

export type Talent = z.infer<typeof TalentSchema>

/////////////////////////////////////////
// TALENT GROUP SCHEMA
/////////////////////////////////////////

export const TalentGroupSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type TalentGroup = z.infer<typeof TalentGroupSchema>

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  id: z.cuid(),
  email: z.string(),
  name: z.string().nullable(),
  icon: z.string().nullable(),
  locale: z.string().nullable(),
  theme: z.string().nullable(),
  notificationGerira: z.boolean(),
  notificationGeriraMode: z.string(),
  notificationMyoshiStartProgram: z.boolean(),
  notificationMyoshiCreateProgram: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type User = z.infer<typeof UserSchema>

/////////////////////////////////////////
// WEB PUSH SUBSCRIPTION SCHEMA
/////////////////////////////////////////

export const WebPushSubscriptionSchema = z.object({
  id: z.cuid(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  userId: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type WebPushSubscription = z.infer<typeof WebPushSubscriptionSchema>

/////////////////////////////////////////
// WEB PUSH TOPIC SCHEMA
/////////////////////////////////////////

export const WebPushTopicSchema = z.object({
  id: z.cuid(),
  topic: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type WebPushTopic = z.infer<typeof WebPushTopicSchema>

/////////////////////////////////////////
// FAVORITE TALENTS ON USERS SCHEMA
/////////////////////////////////////////

export const FavoriteTalentsOnUsersSchema = z.object({
  userId: z.string(),
  talentId: z.number().int(),
  order: z.number().int(),
})

export type FavoriteTalentsOnUsers = z.infer<typeof FavoriteTalentsOnUsersSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// PROGRAM
//------------------------------------------------------

export const ProgramIncludeSchema: z.ZodType<Prisma.ProgramInclude> = z.object({
  topic: z.union([z.boolean(),z.lazy(() => WebPushTopicArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
  colaboTalents: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProgramCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const ProgramArgsSchema: z.ZodType<Prisma.ProgramDefaultArgs> = z.object({
  select: z.lazy(() => ProgramSelectSchema).optional(),
  include: z.lazy(() => ProgramIncludeSchema).optional(),
}).strict();

export const ProgramCountOutputTypeArgsSchema: z.ZodType<Prisma.ProgramCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => ProgramCountOutputTypeSelectSchema).nullish(),
}).strict();

export const ProgramCountOutputTypeSelectSchema: z.ZodType<Prisma.ProgramCountOutputTypeSelect> = z.object({
  colaboTalents: z.boolean().optional(),
}).strict();

export const ProgramSelectSchema: z.ZodType<Prisma.ProgramSelect> = z.object({
  id: z.boolean().optional(),
  videoId: z.boolean().optional(),
  title: z.boolean().optional(),
  description: z.boolean().optional(),
  url: z.boolean().optional(),
  thumbnail: z.boolean().optional(),
  status: z.boolean().optional(),
  platform: z.boolean().optional(),
  scheduledStartTime: z.boolean().optional(),
  scheduledEndTime: z.boolean().optional(),
  actualStartTime: z.boolean().optional(),
  actualEndTime: z.boolean().optional(),
  concurrentViewers: z.boolean().optional(),
  viewCount: z.boolean().optional(),
  duration: z.boolean().optional(),
  talentId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  topicId: z.boolean().optional(),
  topic: z.union([z.boolean(),z.lazy(() => WebPushTopicArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
  colaboTalents: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProgramCountOutputTypeArgsSchema)]).optional(),
}).strict()

// YOU TUBE CHANNEL
//------------------------------------------------------

export const YouTubeChannelIncludeSchema: z.ZodType<Prisma.YouTubeChannelInclude> = z.object({
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
}).strict();

export const YouTubeChannelArgsSchema: z.ZodType<Prisma.YouTubeChannelDefaultArgs> = z.object({
  select: z.lazy(() => YouTubeChannelSelectSchema).optional(),
  include: z.lazy(() => YouTubeChannelIncludeSchema).optional(),
}).strict();

export const YouTubeChannelSelectSchema: z.ZodType<Prisma.YouTubeChannelSelect> = z.object({
  id: z.boolean().optional(),
  channelId: z.boolean().optional(),
  customUrl: z.boolean().optional(),
  talentId: z.boolean().optional(),
  title: z.boolean().optional(),
  icon: z.boolean().optional(),
  bannerExternalUrl: z.boolean().optional(),
  url: z.boolean().optional(),
  subscriberCount: z.boolean().optional(),
  callbackUrl: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
}).strict()

// TALENT
//------------------------------------------------------

export const TalentIncludeSchema: z.ZodType<Prisma.TalentInclude> = z.object({
  topic: z.union([z.boolean(),z.lazy(() => WebPushTopicArgsSchema)]).optional(),
  ytChannels: z.union([z.boolean(),z.lazy(() => YouTubeChannelFindManyArgsSchema)]).optional(),
  programs: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  colaboPrograms: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  talentGroups: z.union([z.boolean(),z.lazy(() => TalentGroupFindManyArgsSchema)]).optional(),
  FavoriteTalentsOnUsers: z.union([z.boolean(),z.lazy(() => FavoriteTalentsOnUsersFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TalentCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const TalentArgsSchema: z.ZodType<Prisma.TalentDefaultArgs> = z.object({
  select: z.lazy(() => TalentSelectSchema).optional(),
  include: z.lazy(() => TalentIncludeSchema).optional(),
}).strict();

export const TalentCountOutputTypeArgsSchema: z.ZodType<Prisma.TalentCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => TalentCountOutputTypeSelectSchema).nullish(),
}).strict();

export const TalentCountOutputTypeSelectSchema: z.ZodType<Prisma.TalentCountOutputTypeSelect> = z.object({
  ytChannels: z.boolean().optional(),
  programs: z.boolean().optional(),
  colaboPrograms: z.boolean().optional(),
  talentGroups: z.boolean().optional(),
  FavoriteTalentsOnUsers: z.boolean().optional(),
}).strict();

export const TalentSelectSchema: z.ZodType<Prisma.TalentSelect> = z.object({
  id: z.boolean().optional(),
  nameJp: z.boolean().optional(),
  nameEn: z.boolean().optional(),
  birthday: z.boolean().optional(),
  debut: z.boolean().optional(),
  icon: z.boolean().optional(),
  youtubeSubscribers: z.boolean().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  topicId: z.boolean().optional(),
  topic: z.union([z.boolean(),z.lazy(() => WebPushTopicArgsSchema)]).optional(),
  ytChannels: z.union([z.boolean(),z.lazy(() => YouTubeChannelFindManyArgsSchema)]).optional(),
  programs: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  colaboPrograms: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  talentGroups: z.union([z.boolean(),z.lazy(() => TalentGroupFindManyArgsSchema)]).optional(),
  FavoriteTalentsOnUsers: z.union([z.boolean(),z.lazy(() => FavoriteTalentsOnUsersFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TalentCountOutputTypeArgsSchema)]).optional(),
}).strict()

// TALENT GROUP
//------------------------------------------------------

export const TalentGroupIncludeSchema: z.ZodType<Prisma.TalentGroupInclude> = z.object({
  talents: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TalentGroupCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const TalentGroupArgsSchema: z.ZodType<Prisma.TalentGroupDefaultArgs> = z.object({
  select: z.lazy(() => TalentGroupSelectSchema).optional(),
  include: z.lazy(() => TalentGroupIncludeSchema).optional(),
}).strict();

export const TalentGroupCountOutputTypeArgsSchema: z.ZodType<Prisma.TalentGroupCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => TalentGroupCountOutputTypeSelectSchema).nullish(),
}).strict();

export const TalentGroupCountOutputTypeSelectSchema: z.ZodType<Prisma.TalentGroupCountOutputTypeSelect> = z.object({
  talents: z.boolean().optional(),
}).strict();

export const TalentGroupSelectSchema: z.ZodType<Prisma.TalentGroupSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  icon: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  talents: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TalentGroupCountOutputTypeArgsSchema)]).optional(),
}).strict()

// USER
//------------------------------------------------------

export const UserIncludeSchema: z.ZodType<Prisma.UserInclude> = z.object({
  favoriteTalents: z.union([z.boolean(),z.lazy(() => FavoriteTalentsOnUsersFindManyArgsSchema)]).optional(),
  webPushSubscription: z.union([z.boolean(),z.lazy(() => WebPushSubscriptionFindManyArgsSchema)]).optional(),
  topics: z.union([z.boolean(),z.lazy(() => WebPushTopicFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const UserArgsSchema: z.ZodType<Prisma.UserDefaultArgs> = z.object({
  select: z.lazy(() => UserSelectSchema).optional(),
  include: z.lazy(() => UserIncludeSchema).optional(),
}).strict();

export const UserCountOutputTypeArgsSchema: z.ZodType<Prisma.UserCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => UserCountOutputTypeSelectSchema).nullish(),
}).strict();

export const UserCountOutputTypeSelectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect> = z.object({
  favoriteTalents: z.boolean().optional(),
  webPushSubscription: z.boolean().optional(),
  topics: z.boolean().optional(),
}).strict();

export const UserSelectSchema: z.ZodType<Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  email: z.boolean().optional(),
  name: z.boolean().optional(),
  icon: z.boolean().optional(),
  locale: z.boolean().optional(),
  theme: z.boolean().optional(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.boolean().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  favoriteTalents: z.union([z.boolean(),z.lazy(() => FavoriteTalentsOnUsersFindManyArgsSchema)]).optional(),
  webPushSubscription: z.union([z.boolean(),z.lazy(() => WebPushSubscriptionFindManyArgsSchema)]).optional(),
  topics: z.union([z.boolean(),z.lazy(() => WebPushTopicFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict()

// WEB PUSH SUBSCRIPTION
//------------------------------------------------------

export const WebPushSubscriptionIncludeSchema: z.ZodType<Prisma.WebPushSubscriptionInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const WebPushSubscriptionArgsSchema: z.ZodType<Prisma.WebPushSubscriptionDefaultArgs> = z.object({
  select: z.lazy(() => WebPushSubscriptionSelectSchema).optional(),
  include: z.lazy(() => WebPushSubscriptionIncludeSchema).optional(),
}).strict();

export const WebPushSubscriptionSelectSchema: z.ZodType<Prisma.WebPushSubscriptionSelect> = z.object({
  id: z.boolean().optional(),
  endpoint: z.boolean().optional(),
  p256dh: z.boolean().optional(),
  auth: z.boolean().optional(),
  userId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

// WEB PUSH TOPIC
//------------------------------------------------------

export const WebPushTopicIncludeSchema: z.ZodType<Prisma.WebPushTopicInclude> = z.object({
  program: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  users: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => WebPushTopicCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const WebPushTopicArgsSchema: z.ZodType<Prisma.WebPushTopicDefaultArgs> = z.object({
  select: z.lazy(() => WebPushTopicSelectSchema).optional(),
  include: z.lazy(() => WebPushTopicIncludeSchema).optional(),
}).strict();

export const WebPushTopicCountOutputTypeArgsSchema: z.ZodType<Prisma.WebPushTopicCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => WebPushTopicCountOutputTypeSelectSchema).nullish(),
}).strict();

export const WebPushTopicCountOutputTypeSelectSchema: z.ZodType<Prisma.WebPushTopicCountOutputTypeSelect> = z.object({
  program: z.boolean().optional(),
  talent: z.boolean().optional(),
  users: z.boolean().optional(),
}).strict();

export const WebPushTopicSelectSchema: z.ZodType<Prisma.WebPushTopicSelect> = z.object({
  id: z.boolean().optional(),
  topic: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  program: z.union([z.boolean(),z.lazy(() => ProgramFindManyArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentFindManyArgsSchema)]).optional(),
  users: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => WebPushTopicCountOutputTypeArgsSchema)]).optional(),
}).strict()

// FAVORITE TALENTS ON USERS
//------------------------------------------------------

export const FavoriteTalentsOnUsersIncludeSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
}).strict();

export const FavoriteTalentsOnUsersArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersDefaultArgs> = z.object({
  select: z.lazy(() => FavoriteTalentsOnUsersSelectSchema).optional(),
  include: z.lazy(() => FavoriteTalentsOnUsersIncludeSchema).optional(),
}).strict();

export const FavoriteTalentsOnUsersSelectSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersSelect> = z.object({
  userId: z.boolean().optional(),
  talentId: z.boolean().optional(),
  order: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  talent: z.union([z.boolean(),z.lazy(() => TalentArgsSchema)]).optional(),
}).strict()


/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const ProgramWhereInputSchema: z.ZodType<Prisma.ProgramWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProgramWhereInputSchema), z.lazy(() => ProgramWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProgramWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProgramWhereInputSchema), z.lazy(() => ProgramWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  videoId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  thumbnail: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  platform: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  scheduledStartTime: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  scheduledEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualStartTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  concurrentViewers: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  viewCount: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  duration: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  topic: z.union([ z.lazy(() => WebPushTopicNullableScalarRelationFilterSchema), z.lazy(() => WebPushTopicWhereInputSchema) ]).optional().nullable(),
  talent: z.union([ z.lazy(() => TalentNullableScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional().nullable(),
  colaboTalents: z.lazy(() => TalentListRelationFilterSchema).optional(),
});

export const ProgramOrderByWithRelationInputSchema: z.ZodType<Prisma.ProgramOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  videoId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  thumbnail: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  platform: z.lazy(() => SortOrderSchema).optional(),
  scheduledStartTime: z.lazy(() => SortOrderSchema).optional(),
  scheduledEndTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  actualStartTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  actualEndTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  concurrentViewers: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  viewCount: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  duration: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  talentId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicOrderByWithRelationInputSchema).optional(),
  talent: z.lazy(() => TalentOrderByWithRelationInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentOrderByRelationAggregateInputSchema).optional(),
});

export const ProgramWhereUniqueInputSchema: z.ZodType<Prisma.ProgramWhereUniqueInput> = z.union([
  z.object({
    id: z.number().int(),
    videoId: z.string(),
  }),
  z.object({
    id: z.number().int(),
  }),
  z.object({
    videoId: z.string(),
  }),
])
.and(z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string().optional(),
  AND: z.union([ z.lazy(() => ProgramWhereInputSchema), z.lazy(() => ProgramWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProgramWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProgramWhereInputSchema), z.lazy(() => ProgramWhereInputSchema).array() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  thumbnail: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  platform: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  scheduledStartTime: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  scheduledEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualStartTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  concurrentViewers: z.union([ z.lazy(() => IntNullableFilterSchema), z.number().int() ]).optional().nullable(),
  viewCount: z.union([ z.lazy(() => IntNullableFilterSchema), z.number().int() ]).optional().nullable(),
  duration: z.union([ z.lazy(() => IntNullableFilterSchema), z.number().int() ]).optional().nullable(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number().int() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  topic: z.union([ z.lazy(() => WebPushTopicNullableScalarRelationFilterSchema), z.lazy(() => WebPushTopicWhereInputSchema) ]).optional().nullable(),
  talent: z.union([ z.lazy(() => TalentNullableScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional().nullable(),
  colaboTalents: z.lazy(() => TalentListRelationFilterSchema).optional(),
}));

export const ProgramOrderByWithAggregationInputSchema: z.ZodType<Prisma.ProgramOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  videoId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  thumbnail: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  platform: z.lazy(() => SortOrderSchema).optional(),
  scheduledStartTime: z.lazy(() => SortOrderSchema).optional(),
  scheduledEndTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  actualStartTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  actualEndTime: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  concurrentViewers: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  viewCount: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  duration: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  talentId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => ProgramCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => ProgramAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ProgramMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ProgramMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => ProgramSumOrderByAggregateInputSchema).optional(),
});

export const ProgramScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ProgramScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProgramScalarWhereWithAggregatesInputSchema), z.lazy(() => ProgramScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProgramScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProgramScalarWhereWithAggregatesInputSchema), z.lazy(() => ProgramScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  videoId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  thumbnail: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  platform: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  scheduledStartTime: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  scheduledEndTime: z.union([ z.lazy(() => DateTimeNullableWithAggregatesFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualStartTime: z.union([ z.lazy(() => DateTimeNullableWithAggregatesFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualEndTime: z.union([ z.lazy(() => DateTimeNullableWithAggregatesFilterSchema), z.coerce.date() ]).optional().nullable(),
  concurrentViewers: z.union([ z.lazy(() => IntNullableWithAggregatesFilterSchema), z.number() ]).optional().nullable(),
  viewCount: z.union([ z.lazy(() => IntNullableWithAggregatesFilterSchema), z.number() ]).optional().nullable(),
  duration: z.union([ z.lazy(() => IntNullableWithAggregatesFilterSchema), z.number() ]).optional().nullable(),
  talentId: z.union([ z.lazy(() => IntNullableWithAggregatesFilterSchema), z.number() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
});

export const YouTubeChannelWhereInputSchema: z.ZodType<Prisma.YouTubeChannelWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => YouTubeChannelWhereInputSchema), z.lazy(() => YouTubeChannelWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => YouTubeChannelWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => YouTubeChannelWhereInputSchema), z.lazy(() => YouTubeChannelWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  channelId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  customUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  subscriberCount: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  callbackUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  talent: z.union([ z.lazy(() => TalentNullableScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional().nullable(),
});

export const YouTubeChannelOrderByWithRelationInputSchema: z.ZodType<Prisma.YouTubeChannelOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  channelId: z.lazy(() => SortOrderSchema).optional(),
  customUrl: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
  callbackUrl: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  talent: z.lazy(() => TalentOrderByWithRelationInputSchema).optional(),
});

export const YouTubeChannelWhereUniqueInputSchema: z.ZodType<Prisma.YouTubeChannelWhereUniqueInput> = z.union([
  z.object({
    id: z.number().int(),
    channelId: z.string(),
    customUrl: z.string(),
  }),
  z.object({
    id: z.number().int(),
    channelId: z.string(),
  }),
  z.object({
    id: z.number().int(),
    customUrl: z.string(),
  }),
  z.object({
    id: z.number().int(),
  }),
  z.object({
    channelId: z.string(),
    customUrl: z.string(),
  }),
  z.object({
    channelId: z.string(),
  }),
  z.object({
    customUrl: z.string(),
  }),
])
.and(z.strictObject({
  id: z.number().int().optional(),
  channelId: z.string().optional(),
  customUrl: z.string().optional(),
  AND: z.union([ z.lazy(() => YouTubeChannelWhereInputSchema), z.lazy(() => YouTubeChannelWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => YouTubeChannelWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => YouTubeChannelWhereInputSchema), z.lazy(() => YouTubeChannelWhereInputSchema).array() ]).optional(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number().int() ]).optional().nullable(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  subscriberCount: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  callbackUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  talent: z.union([ z.lazy(() => TalentNullableScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional().nullable(),
}));

export const YouTubeChannelOrderByWithAggregationInputSchema: z.ZodType<Prisma.YouTubeChannelOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  channelId: z.lazy(() => SortOrderSchema).optional(),
  customUrl: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
  callbackUrl: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => YouTubeChannelCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => YouTubeChannelAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => YouTubeChannelMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => YouTubeChannelMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => YouTubeChannelSumOrderByAggregateInputSchema).optional(),
});

export const YouTubeChannelScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.YouTubeChannelScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => YouTubeChannelScalarWhereWithAggregatesInputSchema), z.lazy(() => YouTubeChannelScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => YouTubeChannelScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => YouTubeChannelScalarWhereWithAggregatesInputSchema), z.lazy(() => YouTubeChannelScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  channelId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  customUrl: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntNullableWithAggregatesFilterSchema), z.number() ]).optional().nullable(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  url: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  subscriberCount: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  callbackUrl: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const TalentWhereInputSchema: z.ZodType<Prisma.TalentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentWhereInputSchema), z.lazy(() => TalentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentWhereInputSchema), z.lazy(() => TalentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  nameJp: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  nameEn: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  birthday: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  debut: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  youtubeSubscribers: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  isGraduated: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  isGroup: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  topic: z.union([ z.lazy(() => WebPushTopicNullableScalarRelationFilterSchema), z.lazy(() => WebPushTopicWhereInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelListRelationFilterSchema).optional(),
  programs: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupListRelationFilterSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersListRelationFilterSchema).optional(),
});

export const TalentOrderByWithRelationInputSchema: z.ZodType<Prisma.TalentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  nameJp: z.lazy(() => SortOrderSchema).optional(),
  nameEn: z.lazy(() => SortOrderSchema).optional(),
  birthday: z.lazy(() => SortOrderSchema).optional(),
  debut: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
  isGraduated: z.lazy(() => SortOrderSchema).optional(),
  isGroup: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicOrderByWithRelationInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelOrderByRelationAggregateInputSchema).optional(),
  programs: z.lazy(() => ProgramOrderByRelationAggregateInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramOrderByRelationAggregateInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupOrderByRelationAggregateInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersOrderByRelationAggregateInputSchema).optional(),
});

export const TalentWhereUniqueInputSchema: z.ZodType<Prisma.TalentWhereUniqueInput> = z.union([
  z.object({
    id: z.number().int(),
    nameJp: z.string(),
    nameEn: z.string(),
  }),
  z.object({
    id: z.number().int(),
    nameJp: z.string(),
  }),
  z.object({
    id: z.number().int(),
    nameEn: z.string(),
  }),
  z.object({
    id: z.number().int(),
  }),
  z.object({
    nameJp: z.string(),
    nameEn: z.string(),
  }),
  z.object({
    nameJp: z.string(),
  }),
  z.object({
    nameEn: z.string(),
  }),
])
.and(z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string().optional(),
  nameEn: z.string().optional(),
  AND: z.union([ z.lazy(() => TalentWhereInputSchema), z.lazy(() => TalentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentWhereInputSchema), z.lazy(() => TalentWhereInputSchema).array() ]).optional(),
  birthday: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  debut: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  youtubeSubscribers: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  isGraduated: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  isGroup: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  topic: z.union([ z.lazy(() => WebPushTopicNullableScalarRelationFilterSchema), z.lazy(() => WebPushTopicWhereInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelListRelationFilterSchema).optional(),
  programs: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupListRelationFilterSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersListRelationFilterSchema).optional(),
}));

export const TalentOrderByWithAggregationInputSchema: z.ZodType<Prisma.TalentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  nameJp: z.lazy(() => SortOrderSchema).optional(),
  nameEn: z.lazy(() => SortOrderSchema).optional(),
  birthday: z.lazy(() => SortOrderSchema).optional(),
  debut: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
  isGraduated: z.lazy(() => SortOrderSchema).optional(),
  isGroup: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => TalentCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => TalentAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => TalentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => TalentMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => TalentSumOrderByAggregateInputSchema).optional(),
});

export const TalentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.TalentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentScalarWhereWithAggregatesInputSchema), z.lazy(() => TalentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentScalarWhereWithAggregatesInputSchema), z.lazy(() => TalentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  nameJp: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  nameEn: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  birthday: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  debut: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  icon: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  youtubeSubscribers: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  isGraduated: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  isGroup: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
});

export const TalentGroupWhereInputSchema: z.ZodType<Prisma.TalentGroupWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentGroupWhereInputSchema), z.lazy(() => TalentGroupWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentGroupWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentGroupWhereInputSchema), z.lazy(() => TalentGroupWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  talents: z.lazy(() => TalentListRelationFilterSchema).optional(),
});

export const TalentGroupOrderByWithRelationInputSchema: z.ZodType<Prisma.TalentGroupOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  talents: z.lazy(() => TalentOrderByRelationAggregateInputSchema).optional(),
});

export const TalentGroupWhereUniqueInputSchema: z.ZodType<Prisma.TalentGroupWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => TalentGroupWhereInputSchema), z.lazy(() => TalentGroupWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentGroupWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentGroupWhereInputSchema), z.lazy(() => TalentGroupWhereInputSchema).array() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  talents: z.lazy(() => TalentListRelationFilterSchema).optional(),
}));

export const TalentGroupOrderByWithAggregationInputSchema: z.ZodType<Prisma.TalentGroupOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => TalentGroupCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => TalentGroupAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => TalentGroupMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => TalentGroupMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => TalentGroupSumOrderByAggregateInputSchema).optional(),
});

export const TalentGroupScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.TalentGroupScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentGroupScalarWhereWithAggregatesInputSchema), z.lazy(() => TalentGroupScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentGroupScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentGroupScalarWhereWithAggregatesInputSchema), z.lazy(() => TalentGroupScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const UserWhereInputSchema: z.ZodType<Prisma.UserWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  icon: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  locale: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  theme: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  notificationGerira: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationGeriraMode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersListRelationFilterSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionListRelationFilterSchema).optional(),
  topics: z.lazy(() => WebPushTopicListRelationFilterSchema).optional(),
});

export const UserOrderByWithRelationInputSchema: z.ZodType<Prisma.UserOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  name: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  icon: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  locale: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  theme: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  notificationGerira: z.lazy(() => SortOrderSchema).optional(),
  notificationGeriraMode: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiStartProgram: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiCreateProgram: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersOrderByRelationAggregateInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionOrderByRelationAggregateInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicOrderByRelationAggregateInputSchema).optional(),
});

export const UserWhereUniqueInputSchema: z.ZodType<Prisma.UserWhereUniqueInput> = z.union([
  z.object({
    id: z.cuid(),
    email: z.string(),
  }),
  z.object({
    id: z.cuid(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.strictObject({
  id: z.cuid().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  name: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  icon: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  locale: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  theme: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  notificationGerira: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationGeriraMode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersListRelationFilterSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionListRelationFilterSchema).optional(),
  topics: z.lazy(() => WebPushTopicListRelationFilterSchema).optional(),
}));

export const UserOrderByWithAggregationInputSchema: z.ZodType<Prisma.UserOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  name: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  icon: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  locale: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  theme: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  notificationGerira: z.lazy(() => SortOrderSchema).optional(),
  notificationGeriraMode: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiStartProgram: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiCreateProgram: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => UserCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => UserMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => UserMinOrderByAggregateInputSchema).optional(),
});

export const UserScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.UserScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  icon: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  locale: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  theme: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  notificationGerira: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  notificationGeriraMode: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const WebPushSubscriptionWhereInputSchema: z.ZodType<Prisma.WebPushSubscriptionWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushSubscriptionWhereInputSchema), z.lazy(() => WebPushSubscriptionWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushSubscriptionWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushSubscriptionWhereInputSchema), z.lazy(() => WebPushSubscriptionWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  endpoint: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  p256dh: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  auth: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const WebPushSubscriptionOrderByWithRelationInputSchema: z.ZodType<Prisma.WebPushSubscriptionOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  endpoint: z.lazy(() => SortOrderSchema).optional(),
  p256dh: z.lazy(() => SortOrderSchema).optional(),
  auth: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const WebPushSubscriptionWhereUniqueInputSchema: z.ZodType<Prisma.WebPushSubscriptionWhereUniqueInput> = z.union([
  z.object({
    id: z.cuid(),
    endpoint: z.string(),
  }),
  z.object({
    id: z.cuid(),
  }),
  z.object({
    endpoint: z.string(),
  }),
])
.and(z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string().optional(),
  AND: z.union([ z.lazy(() => WebPushSubscriptionWhereInputSchema), z.lazy(() => WebPushSubscriptionWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushSubscriptionWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushSubscriptionWhereInputSchema), z.lazy(() => WebPushSubscriptionWhereInputSchema).array() ]).optional(),
  p256dh: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  auth: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const WebPushSubscriptionOrderByWithAggregationInputSchema: z.ZodType<Prisma.WebPushSubscriptionOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  endpoint: z.lazy(() => SortOrderSchema).optional(),
  p256dh: z.lazy(() => SortOrderSchema).optional(),
  auth: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => WebPushSubscriptionCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => WebPushSubscriptionMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => WebPushSubscriptionMinOrderByAggregateInputSchema).optional(),
});

export const WebPushSubscriptionScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.WebPushSubscriptionScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereWithAggregatesInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushSubscriptionScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereWithAggregatesInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  endpoint: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  p256dh: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  auth: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const WebPushTopicWhereInputSchema: z.ZodType<Prisma.WebPushTopicWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushTopicWhereInputSchema), z.lazy(() => WebPushTopicWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushTopicWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushTopicWhereInputSchema), z.lazy(() => WebPushTopicWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  topic: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  program: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  talent: z.lazy(() => TalentListRelationFilterSchema).optional(),
  users: z.lazy(() => UserListRelationFilterSchema).optional(),
});

export const WebPushTopicOrderByWithRelationInputSchema: z.ZodType<Prisma.WebPushTopicOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  topic: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  program: z.lazy(() => ProgramOrderByRelationAggregateInputSchema).optional(),
  talent: z.lazy(() => TalentOrderByRelationAggregateInputSchema).optional(),
  users: z.lazy(() => UserOrderByRelationAggregateInputSchema).optional(),
});

export const WebPushTopicWhereUniqueInputSchema: z.ZodType<Prisma.WebPushTopicWhereUniqueInput> = z.union([
  z.object({
    id: z.cuid(),
    topic: z.string(),
  }),
  z.object({
    id: z.cuid(),
  }),
  z.object({
    topic: z.string(),
  }),
])
.and(z.strictObject({
  id: z.cuid().optional(),
  topic: z.string().optional(),
  AND: z.union([ z.lazy(() => WebPushTopicWhereInputSchema), z.lazy(() => WebPushTopicWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushTopicWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushTopicWhereInputSchema), z.lazy(() => WebPushTopicWhereInputSchema).array() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  program: z.lazy(() => ProgramListRelationFilterSchema).optional(),
  talent: z.lazy(() => TalentListRelationFilterSchema).optional(),
  users: z.lazy(() => UserListRelationFilterSchema).optional(),
}));

export const WebPushTopicOrderByWithAggregationInputSchema: z.ZodType<Prisma.WebPushTopicOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  topic: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => WebPushTopicCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => WebPushTopicMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => WebPushTopicMinOrderByAggregateInputSchema).optional(),
});

export const WebPushTopicScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.WebPushTopicScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushTopicScalarWhereWithAggregatesInputSchema), z.lazy(() => WebPushTopicScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushTopicScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushTopicScalarWhereWithAggregatesInputSchema), z.lazy(() => WebPushTopicScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  topic: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const FavoriteTalentsOnUsersWhereInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  order: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  talent: z.union([ z.lazy(() => TalentScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersOrderByWithRelationInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersOrderByWithRelationInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  talent: z.lazy(() => TalentOrderByWithRelationInputSchema).optional(),
});

export const FavoriteTalentsOnUsersWhereUniqueInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersWhereUniqueInput> = z.object({
  userId_talentId: z.lazy(() => FavoriteTalentsOnUsersUserIdTalentIdCompoundUniqueInputSchema),
})
.and(z.strictObject({
  userId_talentId: z.lazy(() => FavoriteTalentsOnUsersUserIdTalentIdCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  order: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  talent: z.union([ z.lazy(() => TalentScalarRelationFilterSchema), z.lazy(() => TalentWhereInputSchema) ]).optional(),
}));

export const FavoriteTalentsOnUsersOrderByWithAggregationInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersOrderByWithAggregationInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => FavoriteTalentsOnUsersCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => FavoriteTalentsOnUsersAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => FavoriteTalentsOnUsersMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => FavoriteTalentsOnUsersMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => FavoriteTalentsOnUsersSumOrderByAggregateInputSchema).optional(),
});

export const FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  order: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
});

export const ProgramCreateInputSchema: z.ZodType<Prisma.ProgramCreateInput> = z.strictObject({
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutProgramInputSchema).optional(),
  talent: z.lazy(() => TalentCreateNestedOneWithoutProgramsInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramUncheckedCreateInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  talentId: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  colaboTalents: z.lazy(() => TalentUncheckedCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramUpdateInputSchema: z.ZodType<Prisma.ProgramUpdateInput> = z.strictObject({
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutProgramNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUpdateOneWithoutProgramsNestedInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  colaboTalents: z.lazy(() => TalentUncheckedUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramCreateManyInputSchema: z.ZodType<Prisma.ProgramCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  talentId: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
});

export const ProgramUpdateManyMutationInputSchema: z.ZodType<Prisma.ProgramUpdateManyMutationInput> = z.strictObject({
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ProgramUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const YouTubeChannelCreateInputSchema: z.ZodType<Prisma.YouTubeChannelCreateInput> = z.strictObject({
  channelId: z.string(),
  customUrl: z.string(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talent: z.lazy(() => TalentCreateNestedOneWithoutYtChannelsInputSchema).optional(),
});

export const YouTubeChannelUncheckedCreateInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  channelId: z.string(),
  customUrl: z.string(),
  talentId: z.number().int().optional().nullable(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const YouTubeChannelUpdateInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateInput> = z.strictObject({
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talent: z.lazy(() => TalentUpdateOneWithoutYtChannelsNestedInputSchema).optional(),
});

export const YouTubeChannelUncheckedUpdateInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const YouTubeChannelCreateManyInputSchema: z.ZodType<Prisma.YouTubeChannelCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  channelId: z.string(),
  customUrl: z.string(),
  talentId: z.number().int().optional().nullable(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const YouTubeChannelUpdateManyMutationInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateManyMutationInput> = z.strictObject({
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const YouTubeChannelUncheckedUpdateManyInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentCreateInputSchema: z.ZodType<Prisma.TalentCreateInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateInputSchema: z.ZodType<Prisma.TalentUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUpdateInputSchema: z.ZodType<Prisma.TalentUpdateInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentCreateManyInputSchema: z.ZodType<Prisma.TalentCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
});

export const TalentUpdateManyMutationInputSchema: z.ZodType<Prisma.TalentUpdateManyMutationInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const TalentGroupCreateInputSchema: z.ZodType<Prisma.TalentGroupCreateInput> = z.strictObject({
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talents: z.lazy(() => TalentCreateNestedManyWithoutTalentGroupsInputSchema).optional(),
});

export const TalentGroupUncheckedCreateInputSchema: z.ZodType<Prisma.TalentGroupUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talents: z.lazy(() => TalentUncheckedCreateNestedManyWithoutTalentGroupsInputSchema).optional(),
});

export const TalentGroupUpdateInputSchema: z.ZodType<Prisma.TalentGroupUpdateInput> = z.strictObject({
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talents: z.lazy(() => TalentUpdateManyWithoutTalentGroupsNestedInputSchema).optional(),
});

export const TalentGroupUncheckedUpdateInputSchema: z.ZodType<Prisma.TalentGroupUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talents: z.lazy(() => TalentUncheckedUpdateManyWithoutTalentGroupsNestedInputSchema).optional(),
});

export const TalentGroupCreateManyInputSchema: z.ZodType<Prisma.TalentGroupCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TalentGroupUpdateManyMutationInputSchema: z.ZodType<Prisma.TalentGroupUpdateManyMutationInput> = z.strictObject({
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentGroupUncheckedUpdateManyInputSchema: z.ZodType<Prisma.TalentGroupUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutUserInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserUncheckedCreateInputSchema: z.ZodType<Prisma.UserUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserUpdateInputSchema: z.ZodType<Prisma.UserUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutUserNestedInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const UserUncheckedUpdateInputSchema: z.ZodType<Prisma.UserUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const UserUpdateManyMutationInputSchema: z.ZodType<Prisma.UserUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUncheckedUpdateManyInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionCreateInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutWebPushSubscriptionInputSchema),
});

export const WebPushSubscriptionUncheckedCreateInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  userId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const WebPushSubscriptionUpdateInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutWebPushSubscriptionNestedInputSchema).optional(),
});

export const WebPushSubscriptionUncheckedUpdateInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionCreateManyInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  userId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const WebPushSubscriptionUpdateManyMutationInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionUncheckedUpdateManyInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushTopicCreateInputSchema: z.ZodType<Prisma.WebPushTopicCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramCreateNestedManyWithoutTopicInputSchema).optional(),
  talent: z.lazy(() => TalentCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicUncheckedCreateInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedCreateInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
  talent: z.lazy(() => TalentUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicUpdateInputSchema: z.ZodType<Prisma.WebPushTopicUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUpdateManyWithoutTopicNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const WebPushTopicUncheckedUpdateInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUncheckedUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const WebPushTopicCreateManyInputSchema: z.ZodType<Prisma.WebPushTopicCreateManyInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const WebPushTopicUpdateManyMutationInputSchema: z.ZodType<Prisma.WebPushTopicUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushTopicUncheckedUpdateManyInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersCreateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateInput> = z.strictObject({
  order: z.number().int(),
  user: z.lazy(() => UserCreateNestedOneWithoutFavoriteTalentsInputSchema),
  talent: z.lazy(() => TalentCreateNestedOneWithoutFavoriteTalentsOnUsersInputSchema),
});

export const FavoriteTalentsOnUsersUncheckedCreateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedCreateInput> = z.strictObject({
  userId: z.string(),
  talentId: z.number().int(),
  order: z.number().int(),
});

export const FavoriteTalentsOnUsersUpdateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateInput> = z.strictObject({
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutFavoriteTalentsNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUpdateOneRequiredWithoutFavoriteTalentsOnUsersNestedInputSchema).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateInput> = z.strictObject({
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  talentId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersCreateManyInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyInput> = z.strictObject({
  userId: z.string(),
  talentId: z.number().int(),
  order: z.number().int(),
});

export const FavoriteTalentsOnUsersUpdateManyMutationInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyMutationInput> = z.strictObject({
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateManyInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateManyInput> = z.strictObject({
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  talentId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const IntFilterSchema: z.ZodType<Prisma.IntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const DateTimeNullableFilterSchema: z.ZodType<Prisma.DateTimeNullableFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableFilterSchema) ]).optional().nullable(),
});

export const IntNullableFilterSchema: z.ZodType<Prisma.IntNullableFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableFilterSchema) ]).optional().nullable(),
});

export const StringNullableFilterSchema: z.ZodType<Prisma.StringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
});

export const WebPushTopicNullableScalarRelationFilterSchema: z.ZodType<Prisma.WebPushTopicNullableScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => WebPushTopicWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => WebPushTopicWhereInputSchema).optional().nullable(),
});

export const TalentNullableScalarRelationFilterSchema: z.ZodType<Prisma.TalentNullableScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => TalentWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => TalentWhereInputSchema).optional().nullable(),
});

export const TalentListRelationFilterSchema: z.ZodType<Prisma.TalentListRelationFilter> = z.strictObject({
  every: z.lazy(() => TalentWhereInputSchema).optional(),
  some: z.lazy(() => TalentWhereInputSchema).optional(),
  none: z.lazy(() => TalentWhereInputSchema).optional(),
});

export const SortOrderInputSchema: z.ZodType<Prisma.SortOrderInput> = z.strictObject({
  sort: z.lazy(() => SortOrderSchema),
  nulls: z.lazy(() => NullsOrderSchema).optional(),
});

export const TalentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.TalentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramCountOrderByAggregateInputSchema: z.ZodType<Prisma.ProgramCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  videoId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  thumbnail: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  platform: z.lazy(() => SortOrderSchema).optional(),
  scheduledStartTime: z.lazy(() => SortOrderSchema).optional(),
  scheduledEndTime: z.lazy(() => SortOrderSchema).optional(),
  actualStartTime: z.lazy(() => SortOrderSchema).optional(),
  actualEndTime: z.lazy(() => SortOrderSchema).optional(),
  concurrentViewers: z.lazy(() => SortOrderSchema).optional(),
  viewCount: z.lazy(() => SortOrderSchema).optional(),
  duration: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ProgramAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  concurrentViewers: z.lazy(() => SortOrderSchema).optional(),
  viewCount: z.lazy(() => SortOrderSchema).optional(),
  duration: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ProgramMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  videoId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  thumbnail: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  platform: z.lazy(() => SortOrderSchema).optional(),
  scheduledStartTime: z.lazy(() => SortOrderSchema).optional(),
  scheduledEndTime: z.lazy(() => SortOrderSchema).optional(),
  actualStartTime: z.lazy(() => SortOrderSchema).optional(),
  actualEndTime: z.lazy(() => SortOrderSchema).optional(),
  concurrentViewers: z.lazy(() => SortOrderSchema).optional(),
  viewCount: z.lazy(() => SortOrderSchema).optional(),
  duration: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramMinOrderByAggregateInputSchema: z.ZodType<Prisma.ProgramMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  videoId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  thumbnail: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  platform: z.lazy(() => SortOrderSchema).optional(),
  scheduledStartTime: z.lazy(() => SortOrderSchema).optional(),
  scheduledEndTime: z.lazy(() => SortOrderSchema).optional(),
  actualStartTime: z.lazy(() => SortOrderSchema).optional(),
  actualEndTime: z.lazy(() => SortOrderSchema).optional(),
  concurrentViewers: z.lazy(() => SortOrderSchema).optional(),
  viewCount: z.lazy(() => SortOrderSchema).optional(),
  duration: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramSumOrderByAggregateInputSchema: z.ZodType<Prisma.ProgramSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  concurrentViewers: z.lazy(() => SortOrderSchema).optional(),
  viewCount: z.lazy(() => SortOrderSchema).optional(),
  duration: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
});

export const IntWithAggregatesFilterSchema: z.ZodType<Prisma.IntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const DateTimeNullableWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeNullableWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
});

export const IntNullableWithAggregatesFilterSchema: z.ZodType<Prisma.IntNullableWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatNullableFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedIntNullableFilterSchema).optional(),
});

export const StringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.StringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional(),
});

export const YouTubeChannelCountOrderByAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  channelId: z.lazy(() => SortOrderSchema).optional(),
  customUrl: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  bannerExternalUrl: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
  callbackUrl: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const YouTubeChannelAvgOrderByAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
});

export const YouTubeChannelMaxOrderByAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  channelId: z.lazy(() => SortOrderSchema).optional(),
  customUrl: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  bannerExternalUrl: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
  callbackUrl: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const YouTubeChannelMinOrderByAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  channelId: z.lazy(() => SortOrderSchema).optional(),
  customUrl: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  bannerExternalUrl: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
  callbackUrl: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const YouTubeChannelSumOrderByAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  subscriberCount: z.lazy(() => SortOrderSchema).optional(),
});

export const BoolFilterSchema: z.ZodType<Prisma.BoolFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
});

export const YouTubeChannelListRelationFilterSchema: z.ZodType<Prisma.YouTubeChannelListRelationFilter> = z.strictObject({
  every: z.lazy(() => YouTubeChannelWhereInputSchema).optional(),
  some: z.lazy(() => YouTubeChannelWhereInputSchema).optional(),
  none: z.lazy(() => YouTubeChannelWhereInputSchema).optional(),
});

export const ProgramListRelationFilterSchema: z.ZodType<Prisma.ProgramListRelationFilter> = z.strictObject({
  every: z.lazy(() => ProgramWhereInputSchema).optional(),
  some: z.lazy(() => ProgramWhereInputSchema).optional(),
  none: z.lazy(() => ProgramWhereInputSchema).optional(),
});

export const TalentGroupListRelationFilterSchema: z.ZodType<Prisma.TalentGroupListRelationFilter> = z.strictObject({
  every: z.lazy(() => TalentGroupWhereInputSchema).optional(),
  some: z.lazy(() => TalentGroupWhereInputSchema).optional(),
  none: z.lazy(() => TalentGroupWhereInputSchema).optional(),
});

export const FavoriteTalentsOnUsersListRelationFilterSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersListRelationFilter> = z.strictObject({
  every: z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).optional(),
  some: z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).optional(),
  none: z.lazy(() => FavoriteTalentsOnUsersWhereInputSchema).optional(),
});

export const YouTubeChannelOrderByRelationAggregateInputSchema: z.ZodType<Prisma.YouTubeChannelOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ProgramOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ProgramOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentGroupOrderByRelationAggregateInputSchema: z.ZodType<Prisma.TalentGroupOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const FavoriteTalentsOnUsersOrderByRelationAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentCountOrderByAggregateInputSchema: z.ZodType<Prisma.TalentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  nameJp: z.lazy(() => SortOrderSchema).optional(),
  nameEn: z.lazy(() => SortOrderSchema).optional(),
  birthday: z.lazy(() => SortOrderSchema).optional(),
  debut: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
  isGraduated: z.lazy(() => SortOrderSchema).optional(),
  isGroup: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentAvgOrderByAggregateInputSchema: z.ZodType<Prisma.TalentAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.TalentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  nameJp: z.lazy(() => SortOrderSchema).optional(),
  nameEn: z.lazy(() => SortOrderSchema).optional(),
  birthday: z.lazy(() => SortOrderSchema).optional(),
  debut: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
  isGraduated: z.lazy(() => SortOrderSchema).optional(),
  isGroup: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentMinOrderByAggregateInputSchema: z.ZodType<Prisma.TalentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  nameJp: z.lazy(() => SortOrderSchema).optional(),
  nameEn: z.lazy(() => SortOrderSchema).optional(),
  birthday: z.lazy(() => SortOrderSchema).optional(),
  debut: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
  isGraduated: z.lazy(() => SortOrderSchema).optional(),
  isGroup: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  topicId: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentSumOrderByAggregateInputSchema: z.ZodType<Prisma.TalentSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  youtubeSubscribers: z.lazy(() => SortOrderSchema).optional(),
});

export const BoolWithAggregatesFilterSchema: z.ZodType<Prisma.BoolWithAggregatesFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional(),
});

export const TalentGroupCountOrderByAggregateInputSchema: z.ZodType<Prisma.TalentGroupCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentGroupAvgOrderByAggregateInputSchema: z.ZodType<Prisma.TalentGroupAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentGroupMaxOrderByAggregateInputSchema: z.ZodType<Prisma.TalentGroupMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentGroupMinOrderByAggregateInputSchema: z.ZodType<Prisma.TalentGroupMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentGroupSumOrderByAggregateInputSchema: z.ZodType<Prisma.TalentGroupSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushSubscriptionListRelationFilterSchema: z.ZodType<Prisma.WebPushSubscriptionListRelationFilter> = z.strictObject({
  every: z.lazy(() => WebPushSubscriptionWhereInputSchema).optional(),
  some: z.lazy(() => WebPushSubscriptionWhereInputSchema).optional(),
  none: z.lazy(() => WebPushSubscriptionWhereInputSchema).optional(),
});

export const WebPushTopicListRelationFilterSchema: z.ZodType<Prisma.WebPushTopicListRelationFilter> = z.strictObject({
  every: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
  some: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
  none: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
});

export const WebPushSubscriptionOrderByRelationAggregateInputSchema: z.ZodType<Prisma.WebPushSubscriptionOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushTopicOrderByRelationAggregateInputSchema: z.ZodType<Prisma.WebPushTopicOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const UserCountOrderByAggregateInputSchema: z.ZodType<Prisma.UserCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  locale: z.lazy(() => SortOrderSchema).optional(),
  theme: z.lazy(() => SortOrderSchema).optional(),
  notificationGerira: z.lazy(() => SortOrderSchema).optional(),
  notificationGeriraMode: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiStartProgram: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiCreateProgram: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMaxOrderByAggregateInputSchema: z.ZodType<Prisma.UserMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  locale: z.lazy(() => SortOrderSchema).optional(),
  theme: z.lazy(() => SortOrderSchema).optional(),
  notificationGerira: z.lazy(() => SortOrderSchema).optional(),
  notificationGeriraMode: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiStartProgram: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiCreateProgram: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMinOrderByAggregateInputSchema: z.ZodType<Prisma.UserMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  icon: z.lazy(() => SortOrderSchema).optional(),
  locale: z.lazy(() => SortOrderSchema).optional(),
  theme: z.lazy(() => SortOrderSchema).optional(),
  notificationGerira: z.lazy(() => SortOrderSchema).optional(),
  notificationGeriraMode: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiStartProgram: z.lazy(() => SortOrderSchema).optional(),
  notificationMyoshiCreateProgram: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserScalarRelationFilterSchema: z.ZodType<Prisma.UserScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => UserWhereInputSchema).optional(),
  isNot: z.lazy(() => UserWhereInputSchema).optional(),
});

export const WebPushSubscriptionCountOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushSubscriptionCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  endpoint: z.lazy(() => SortOrderSchema).optional(),
  p256dh: z.lazy(() => SortOrderSchema).optional(),
  auth: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushSubscriptionMaxOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushSubscriptionMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  endpoint: z.lazy(() => SortOrderSchema).optional(),
  p256dh: z.lazy(() => SortOrderSchema).optional(),
  auth: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushSubscriptionMinOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushSubscriptionMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  endpoint: z.lazy(() => SortOrderSchema).optional(),
  p256dh: z.lazy(() => SortOrderSchema).optional(),
  auth: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserListRelationFilterSchema: z.ZodType<Prisma.UserListRelationFilter> = z.strictObject({
  every: z.lazy(() => UserWhereInputSchema).optional(),
  some: z.lazy(() => UserWhereInputSchema).optional(),
  none: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserOrderByRelationAggregateInputSchema: z.ZodType<Prisma.UserOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushTopicCountOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushTopicCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  topic: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushTopicMaxOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushTopicMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  topic: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushTopicMinOrderByAggregateInputSchema: z.ZodType<Prisma.WebPushTopicMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  topic: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TalentScalarRelationFilterSchema: z.ZodType<Prisma.TalentScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => TalentWhereInputSchema).optional(),
  isNot: z.lazy(() => TalentWhereInputSchema).optional(),
});

export const FavoriteTalentsOnUsersUserIdTalentIdCompoundUniqueInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUserIdTalentIdCompoundUniqueInput> = z.strictObject({
  userId: z.string(),
  talentId: z.number(),
});

export const FavoriteTalentsOnUsersCountOrderByAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCountOrderByAggregateInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
});

export const FavoriteTalentsOnUsersAvgOrderByAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersAvgOrderByAggregateInput> = z.strictObject({
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
});

export const FavoriteTalentsOnUsersMaxOrderByAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersMaxOrderByAggregateInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
});

export const FavoriteTalentsOnUsersMinOrderByAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersMinOrderByAggregateInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
});

export const FavoriteTalentsOnUsersSumOrderByAggregateInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersSumOrderByAggregateInput> = z.strictObject({
  talentId: z.lazy(() => SortOrderSchema).optional(),
  order: z.lazy(() => SortOrderSchema).optional(),
});

export const WebPushTopicCreateNestedOneWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicCreateNestedOneWithoutProgramInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutProgramInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => WebPushTopicCreateOrConnectWithoutProgramInputSchema).optional(),
  connect: z.lazy(() => WebPushTopicWhereUniqueInputSchema).optional(),
});

export const TalentCreateNestedOneWithoutProgramsInputSchema: z.ZodType<Prisma.TalentCreateNestedOneWithoutProgramsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutProgramsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutProgramsInputSchema).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
});

export const TalentCreateNestedManyWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentCreateNestedManyWithoutColaboProgramsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentUncheckedCreateNestedManyWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateNestedManyWithoutColaboProgramsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional(),
});

export const IntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.IntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional(),
});

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional(),
});

export const NullableDateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableDateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional().nullable(),
});

export const NullableIntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableIntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional().nullable(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional(),
});

export const WebPushTopicUpdateOneWithoutProgramNestedInputSchema: z.ZodType<Prisma.WebPushTopicUpdateOneWithoutProgramNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutProgramInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => WebPushTopicCreateOrConnectWithoutProgramInputSchema).optional(),
  upsert: z.lazy(() => WebPushTopicUpsertWithoutProgramInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => WebPushTopicWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => WebPushTopicWhereInputSchema) ]).optional(),
  connect: z.lazy(() => WebPushTopicWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => WebPushTopicUpdateToOneWithWhereWithoutProgramInputSchema), z.lazy(() => WebPushTopicUpdateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutProgramInputSchema) ]).optional(),
});

export const TalentUpdateOneWithoutProgramsNestedInputSchema: z.ZodType<Prisma.TalentUpdateOneWithoutProgramsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutProgramsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutProgramsInputSchema).optional(),
  upsert: z.lazy(() => TalentUpsertWithoutProgramsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => TalentWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => TalentWhereInputSchema) ]).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => TalentUpdateToOneWithWhereWithoutProgramsInputSchema), z.lazy(() => TalentUpdateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutProgramsInputSchema) ]).optional(),
});

export const TalentUpdateManyWithoutColaboProgramsNestedInputSchema: z.ZodType<Prisma.TalentUpdateManyWithoutColaboProgramsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutColaboProgramsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutColaboProgramsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutColaboProgramsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const NullableStringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableStringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional().nullable(),
});

export const TalentUncheckedUpdateManyWithoutColaboProgramsNestedInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutColaboProgramsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutColaboProgramsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutColaboProgramsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutColaboProgramsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutColaboProgramsInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutColaboProgramsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const TalentCreateNestedOneWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentCreateNestedOneWithoutYtChannelsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutYtChannelsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutYtChannelsInputSchema).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
});

export const TalentUpdateOneWithoutYtChannelsNestedInputSchema: z.ZodType<Prisma.TalentUpdateOneWithoutYtChannelsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutYtChannelsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutYtChannelsInputSchema).optional(),
  upsert: z.lazy(() => TalentUpsertWithoutYtChannelsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => TalentWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => TalentWhereInputSchema) ]).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => TalentUpdateToOneWithWhereWithoutYtChannelsInputSchema), z.lazy(() => TalentUpdateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutYtChannelsInputSchema) ]).optional(),
});

export const WebPushTopicCreateNestedOneWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicCreateNestedOneWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutTalentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => WebPushTopicCreateOrConnectWithoutTalentInputSchema).optional(),
  connect: z.lazy(() => WebPushTopicWhereUniqueInputSchema).optional(),
});

export const YouTubeChannelCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema).array(), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => YouTubeChannelCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.ProgramCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramCreateWithoutTalentInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramCreateNestedManyWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramCreateNestedManyWithoutColaboTalentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentGroupCreateNestedManyWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupCreateNestedManyWithoutTalentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema).array(), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
});

export const YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema).array(), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => YouTubeChannelCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramUncheckedCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramCreateWithoutTalentInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUncheckedCreateNestedManyWithoutTalentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema).array(), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
});

export const BoolFieldUpdateOperationsInputSchema: z.ZodType<Prisma.BoolFieldUpdateOperationsInput> = z.strictObject({
  set: z.boolean().optional(),
});

export const WebPushTopicUpdateOneWithoutTalentNestedInputSchema: z.ZodType<Prisma.WebPushTopicUpdateOneWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutTalentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => WebPushTopicCreateOrConnectWithoutTalentInputSchema).optional(),
  upsert: z.lazy(() => WebPushTopicUpsertWithoutTalentInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => WebPushTopicWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => WebPushTopicWhereInputSchema) ]).optional(),
  connect: z.lazy(() => WebPushTopicWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => WebPushTopicUpdateToOneWithWhereWithoutTalentInputSchema), z.lazy(() => WebPushTopicUpdateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutTalentInputSchema) ]).optional(),
});

export const YouTubeChannelUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema).array(), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => YouTubeChannelUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => YouTubeChannelCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => YouTubeChannelUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => YouTubeChannelUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => YouTubeChannelScalarWhereInputSchema), z.lazy(() => YouTubeChannelScalarWhereInputSchema).array() ]).optional(),
});

export const ProgramUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramCreateWithoutTalentInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const ProgramUpdateManyWithoutColaboTalentsNestedInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithoutColaboTalentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutColaboTalentsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutColaboTalentsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutColaboTalentsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const TalentGroupUpdateManyWithoutTalentsNestedInputSchema: z.ZodType<Prisma.TalentGroupUpdateManyWithoutTalentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema).array(), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentGroupUpsertWithWhereUniqueWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpsertWithWhereUniqueWithoutTalentsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentGroupUpdateWithWhereUniqueWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpdateWithWhereUniqueWithoutTalentsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentGroupUpdateManyWithWhereWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpdateManyWithWhereWithoutTalentsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentGroupScalarWhereInputSchema), z.lazy(() => TalentGroupScalarWhereInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
});

export const YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema).array(), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema), z.lazy(() => YouTubeChannelCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => YouTubeChannelUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => YouTubeChannelCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => YouTubeChannelWhereUniqueInputSchema), z.lazy(() => YouTubeChannelWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => YouTubeChannelUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => YouTubeChannelUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => YouTubeChannelScalarWhereInputSchema), z.lazy(() => YouTubeChannelScalarWhereInputSchema).array() ]).optional(),
});

export const ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramCreateWithoutTalentInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutColaboTalentsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutColaboTalentsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutColaboTalentsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutColaboTalentsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema: z.ZodType<Prisma.TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema).array(), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema), z.lazy(() => TalentGroupCreateOrConnectWithoutTalentsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentGroupUpsertWithWhereUniqueWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpsertWithWhereUniqueWithoutTalentsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentGroupWhereUniqueInputSchema), z.lazy(() => TalentGroupWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentGroupUpdateWithWhereUniqueWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpdateWithWhereUniqueWithoutTalentsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentGroupUpdateManyWithWhereWithoutTalentsInputSchema), z.lazy(() => TalentGroupUpdateManyWithWhereWithoutTalentsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentGroupScalarWhereInputSchema), z.lazy(() => TalentGroupScalarWhereInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
});

export const TalentCreateNestedManyWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentCreateNestedManyWithoutTalentGroupsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentUncheckedCreateNestedManyWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateNestedManyWithoutTalentGroupsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentUpdateManyWithoutTalentGroupsNestedInputSchema: z.ZodType<Prisma.TalentUpdateManyWithoutTalentGroupsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutTalentGroupsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutTalentGroupsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutTalentGroupsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const TalentUncheckedUpdateManyWithoutTalentGroupsNestedInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutTalentGroupsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTalentGroupsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutTalentGroupsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutTalentGroupsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutTalentGroupsInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutTalentGroupsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
});

export const WebPushSubscriptionCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema).array(), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WebPushSubscriptionCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
});

export const WebPushTopicCreateNestedManyWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicCreateNestedManyWithoutUsersInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema).array(), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
});

export const WebPushSubscriptionUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema).array(), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WebPushSubscriptionCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
});

export const WebPushTopicUncheckedCreateNestedManyWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedCreateNestedManyWithoutUsersInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema).array(), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
});

export const WebPushSubscriptionUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema).array(), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WebPushSubscriptionCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => WebPushSubscriptionUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereInputSchema).array() ]).optional(),
});

export const WebPushTopicUpdateManyWithoutUsersNestedInputSchema: z.ZodType<Prisma.WebPushTopicUpdateManyWithoutUsersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema).array(), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => WebPushTopicUpsertWithWhereUniqueWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpsertWithWhereUniqueWithoutUsersInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => WebPushTopicUpdateWithWhereUniqueWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpdateWithWhereUniqueWithoutUsersInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => WebPushTopicUpdateManyWithWhereWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpdateManyWithWhereWithoutUsersInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => WebPushTopicScalarWhereInputSchema), z.lazy(() => WebPushTopicScalarWhereInputSchema).array() ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema).array(), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema), z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
});

export const WebPushSubscriptionUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema).array(), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WebPushSubscriptionCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema), z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => WebPushSubscriptionUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereInputSchema).array() ]).optional(),
});

export const WebPushTopicUncheckedUpdateManyWithoutUsersNestedInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateManyWithoutUsersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema).array(), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema), z.lazy(() => WebPushTopicCreateOrConnectWithoutUsersInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => WebPushTopicUpsertWithWhereUniqueWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpsertWithWhereUniqueWithoutUsersInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WebPushTopicWhereUniqueInputSchema), z.lazy(() => WebPushTopicWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => WebPushTopicUpdateWithWhereUniqueWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpdateWithWhereUniqueWithoutUsersInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => WebPushTopicUpdateManyWithWhereWithoutUsersInputSchema), z.lazy(() => WebPushTopicUpdateManyWithWhereWithoutUsersInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => WebPushTopicScalarWhereInputSchema), z.lazy(() => WebPushTopicScalarWhereInputSchema).array() ]).optional(),
});

export const UserCreateNestedOneWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutWebPushSubscriptionInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedCreateWithoutWebPushSubscriptionInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutWebPushSubscriptionInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const UserUpdateOneRequiredWithoutWebPushSubscriptionNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutWebPushSubscriptionNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedCreateWithoutWebPushSubscriptionInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutWebPushSubscriptionInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutWebPushSubscriptionInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUpdateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedUpdateWithoutWebPushSubscriptionInputSchema) ]).optional(),
});

export const ProgramCreateNestedManyWithoutTopicInputSchema: z.ZodType<Prisma.ProgramCreateNestedManyWithoutTopicInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramCreateWithoutTopicInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTopicInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentCreateNestedManyWithoutTopicInputSchema: z.ZodType<Prisma.TalentCreateNestedManyWithoutTopicInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentCreateWithoutTopicInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TalentCreateManyTopicInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const UserCreateNestedManyWithoutTopicsInputSchema: z.ZodType<Prisma.UserCreateNestedManyWithoutTopicsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserCreateWithoutTopicsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema), z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramUncheckedCreateNestedManyWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateNestedManyWithoutTopicInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramCreateWithoutTopicInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTopicInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
});

export const TalentUncheckedCreateNestedManyWithoutTopicInputSchema: z.ZodType<Prisma.TalentUncheckedCreateNestedManyWithoutTopicInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentCreateWithoutTopicInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TalentCreateManyTopicInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
});

export const UserUncheckedCreateNestedManyWithoutTopicsInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutTopicsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserCreateWithoutTopicsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema), z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export const ProgramUpdateManyWithoutTopicNestedInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithoutTopicNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramCreateWithoutTopicInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTopicInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutTopicInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutTopicInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const TalentUpdateManyWithoutTopicNestedInputSchema: z.ZodType<Prisma.TalentUpdateManyWithoutTopicNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentCreateWithoutTopicInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TalentCreateManyTopicInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutTopicInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutTopicInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const UserUpdateManyWithoutTopicsNestedInputSchema: z.ZodType<Prisma.UserUpdateManyWithoutTopicsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserCreateWithoutTopicsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema), z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutTopicsInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutTopicsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutTopicsInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutTopicsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutTopicsInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutTopicsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export const ProgramUncheckedUpdateManyWithoutTopicNestedInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutTopicNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramCreateWithoutTopicInputSchema).array(), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema), z.lazy(() => ProgramCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => ProgramUpsertWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProgramCreateManyTopicInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProgramWhereUniqueInputSchema), z.lazy(() => ProgramWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => ProgramUpdateWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProgramUpdateManyWithWhereWithoutTopicInputSchema), z.lazy(() => ProgramUpdateManyWithWhereWithoutTopicInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
});

export const TalentUncheckedUpdateManyWithoutTopicNestedInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutTopicNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentCreateWithoutTopicInputSchema).array(), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema), z.lazy(() => TalentCreateOrConnectWithoutTopicInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TalentUpsertWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => TalentUpsertWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TalentCreateManyTopicInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TalentWhereUniqueInputSchema), z.lazy(() => TalentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TalentUpdateWithWhereUniqueWithoutTopicInputSchema), z.lazy(() => TalentUpdateWithWhereUniqueWithoutTopicInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TalentUpdateManyWithWhereWithoutTopicInputSchema), z.lazy(() => TalentUpdateManyWithWhereWithoutTopicInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
});

export const UserUncheckedUpdateManyWithoutTopicsNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutTopicsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserCreateWithoutTopicsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema), z.lazy(() => UserCreateOrConnectWithoutTopicsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutTopicsInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutTopicsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutTopicsInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutTopicsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutTopicsInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutTopicsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export const UserCreateNestedOneWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutFavoriteTalentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFavoriteTalentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutFavoriteTalentsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const TalentCreateNestedOneWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentCreateNestedOneWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutFavoriteTalentsOnUsersInputSchema).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
});

export const UserUpdateOneRequiredWithoutFavoriteTalentsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutFavoriteTalentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFavoriteTalentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutFavoriteTalentsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutFavoriteTalentsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUpdateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFavoriteTalentsInputSchema) ]).optional(),
});

export const TalentUpdateOneRequiredWithoutFavoriteTalentsOnUsersNestedInputSchema: z.ZodType<Prisma.TalentUpdateOneRequiredWithoutFavoriteTalentsOnUsersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TalentCreateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TalentCreateOrConnectWithoutFavoriteTalentsOnUsersInputSchema).optional(),
  upsert: z.lazy(() => TalentUpsertWithoutFavoriteTalentsOnUsersInputSchema).optional(),
  connect: z.lazy(() => TalentWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => TalentUpdateToOneWithWhereWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUpdateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutFavoriteTalentsOnUsersInputSchema) ]).optional(),
});

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const NestedDateTimeNullableFilterSchema: z.ZodType<Prisma.NestedDateTimeNullableFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableFilterSchema) ]).optional().nullable(),
});

export const NestedIntNullableFilterSchema: z.ZodType<Prisma.NestedIntNullableFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableFilterSchema) ]).optional().nullable(),
});

export const NestedStringNullableFilterSchema: z.ZodType<Prisma.NestedStringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
});

export const NestedIntWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const NestedFloatFilterSchema: z.ZodType<Prisma.NestedFloatFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedFloatFilterSchema) ]).optional(),
});

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const NestedDateTimeNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeNullableWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
});

export const NestedIntNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntNullableWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatNullableFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedIntNullableFilterSchema).optional(),
});

export const NestedFloatNullableFilterSchema: z.ZodType<Prisma.NestedFloatNullableFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedFloatNullableFilterSchema) ]).optional().nullable(),
});

export const NestedStringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional(),
});

export const NestedBoolFilterSchema: z.ZodType<Prisma.NestedBoolFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
});

export const NestedBoolWithAggregatesFilterSchema: z.ZodType<Prisma.NestedBoolWithAggregatesFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional(),
});

export const WebPushTopicCreateWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicCreateWithoutProgramInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talent: z.lazy(() => TalentCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicUncheckedCreateWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedCreateWithoutProgramInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talent: z.lazy(() => TalentUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicCreateOrConnectWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicCreateOrConnectWithoutProgramInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutProgramInputSchema) ]),
});

export const TalentCreateWithoutProgramsInputSchema: z.ZodType<Prisma.TalentCreateWithoutProgramsInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutProgramsInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutProgramsInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutProgramsInputSchema) ]),
});

export const TalentCreateWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentCreateWithoutColaboProgramsInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutColaboProgramsInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutColaboProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema) ]),
});

export const WebPushTopicUpsertWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicUpsertWithoutProgramInput> = z.strictObject({
  update: z.union([ z.lazy(() => WebPushTopicUpdateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutProgramInputSchema) ]),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutProgramInputSchema) ]),
  where: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
});

export const WebPushTopicUpdateToOneWithWhereWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicUpdateToOneWithWhereWithoutProgramInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => WebPushTopicUpdateWithoutProgramInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutProgramInputSchema) ]),
});

export const WebPushTopicUpdateWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicUpdateWithoutProgramInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talent: z.lazy(() => TalentUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const WebPushTopicUncheckedUpdateWithoutProgramInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateWithoutProgramInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talent: z.lazy(() => TalentUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUncheckedUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const TalentUpsertWithoutProgramsInputSchema: z.ZodType<Prisma.TalentUpsertWithoutProgramsInput> = z.strictObject({
  update: z.union([ z.lazy(() => TalentUpdateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutProgramsInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutProgramsInputSchema) ]),
  where: z.lazy(() => TalentWhereInputSchema).optional(),
});

export const TalentUpdateToOneWithWhereWithoutProgramsInputSchema: z.ZodType<Prisma.TalentUpdateToOneWithWhereWithoutProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => TalentUpdateWithoutProgramsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutProgramsInputSchema) ]),
});

export const TalentUpdateWithoutProgramsInputSchema: z.ZodType<Prisma.TalentUpdateWithoutProgramsInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutProgramsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUpsertWithWhereUniqueWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUpsertWithWhereUniqueWithoutColaboProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => TalentUpdateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutColaboProgramsInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutColaboProgramsInputSchema) ]),
});

export const TalentUpdateWithWhereUniqueWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUpdateWithWhereUniqueWithoutColaboProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateWithoutColaboProgramsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutColaboProgramsInputSchema) ]),
});

export const TalentUpdateManyWithWhereWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUpdateManyWithWhereWithoutColaboProgramsInput> = z.strictObject({
  where: z.lazy(() => TalentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateManyMutationInputSchema), z.lazy(() => TalentUncheckedUpdateManyWithoutColaboProgramsInputSchema) ]),
});

export const TalentScalarWhereInputSchema: z.ZodType<Prisma.TalentScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentScalarWhereInputSchema), z.lazy(() => TalentScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  nameJp: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  nameEn: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  birthday: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  debut: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  youtubeSubscribers: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  isGraduated: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  isGroup: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export const TalentCreateWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentCreateWithoutYtChannelsInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutYtChannelsInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutYtChannelsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutYtChannelsInputSchema) ]),
});

export const TalentUpsertWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentUpsertWithoutYtChannelsInput> = z.strictObject({
  update: z.union([ z.lazy(() => TalentUpdateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutYtChannelsInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutYtChannelsInputSchema) ]),
  where: z.lazy(() => TalentWhereInputSchema).optional(),
});

export const TalentUpdateToOneWithWhereWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentUpdateToOneWithWhereWithoutYtChannelsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => TalentUpdateWithoutYtChannelsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutYtChannelsInputSchema) ]),
});

export const TalentUpdateWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentUpdateWithoutYtChannelsInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutYtChannelsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutYtChannelsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const WebPushTopicCreateWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicCreateWithoutTalentInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicUncheckedCreateWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedCreateWithoutTalentInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutTopicsInputSchema).optional(),
});

export const WebPushTopicCreateOrConnectWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicCreateOrConnectWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutTalentInputSchema) ]),
});

export const YouTubeChannelCreateWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelCreateWithoutTalentInput> = z.strictObject({
  channelId: z.string(),
  customUrl: z.string(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const YouTubeChannelUncheckedCreateWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedCreateWithoutTalentInput> = z.strictObject({
  id: z.number().int().optional(),
  channelId: z.string(),
  customUrl: z.string(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const YouTubeChannelCreateOrConnectWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelCreateOrConnectWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => YouTubeChannelWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema) ]),
});

export const YouTubeChannelCreateManyTalentInputEnvelopeSchema: z.ZodType<Prisma.YouTubeChannelCreateManyTalentInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => YouTubeChannelCreateManyTalentInputSchema), z.lazy(() => YouTubeChannelCreateManyTalentInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ProgramCreateWithoutTalentInputSchema: z.ZodType<Prisma.ProgramCreateWithoutTalentInput> = z.strictObject({
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutProgramInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramUncheckedCreateWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateWithoutTalentInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  colaboTalents: z.lazy(() => TalentUncheckedCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramCreateOrConnectWithoutTalentInputSchema: z.ZodType<Prisma.ProgramCreateOrConnectWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema) ]),
});

export const ProgramCreateManyTalentInputEnvelopeSchema: z.ZodType<Prisma.ProgramCreateManyTalentInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ProgramCreateManyTalentInputSchema), z.lazy(() => ProgramCreateManyTalentInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ProgramCreateWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramCreateWithoutColaboTalentsInput> = z.strictObject({
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutProgramInputSchema).optional(),
  talent: z.lazy(() => TalentCreateNestedOneWithoutProgramsInputSchema).optional(),
});

export const ProgramUncheckedCreateWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateWithoutColaboTalentsInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  talentId: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
});

export const ProgramCreateOrConnectWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramCreateOrConnectWithoutColaboTalentsInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema) ]),
});

export const TalentGroupCreateWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupCreateWithoutTalentsInput> = z.strictObject({
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TalentGroupUncheckedCreateWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUncheckedCreateWithoutTalentsInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string(),
  icon: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TalentGroupCreateOrConnectWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupCreateOrConnectWithoutTalentsInput> = z.strictObject({
  where: z.lazy(() => TalentGroupWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema) ]),
});

export const FavoriteTalentsOnUsersCreateWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateWithoutTalentInput> = z.strictObject({
  order: z.number().int(),
  user: z.lazy(() => UserCreateNestedOneWithoutFavoriteTalentsInputSchema),
});

export const FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInput> = z.strictObject({
  userId: z.string(),
  order: z.number().int(),
});

export const FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateOrConnectWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema) ]),
});

export const FavoriteTalentsOnUsersCreateManyTalentInputEnvelopeSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyTalentInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateManyTalentInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const WebPushTopicUpsertWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicUpsertWithoutTalentInput> = z.strictObject({
  update: z.union([ z.lazy(() => WebPushTopicUpdateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutTalentInputSchema) ]),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutTalentInputSchema) ]),
  where: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
});

export const WebPushTopicUpdateToOneWithWhereWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicUpdateToOneWithWhereWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => WebPushTopicUpdateWithoutTalentInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutTalentInputSchema) ]),
});

export const WebPushTopicUpdateWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicUpdateWithoutTalentInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const WebPushTopicUncheckedUpdateWithoutTalentInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateWithoutTalentInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
  users: z.lazy(() => UserUncheckedUpdateManyWithoutTopicsNestedInputSchema).optional(),
});

export const YouTubeChannelUpsertWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => YouTubeChannelWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => YouTubeChannelUpdateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedUpdateWithoutTalentInputSchema) ]),
  create: z.union([ z.lazy(() => YouTubeChannelCreateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedCreateWithoutTalentInputSchema) ]),
});

export const YouTubeChannelUpdateWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => YouTubeChannelWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => YouTubeChannelUpdateWithoutTalentInputSchema), z.lazy(() => YouTubeChannelUncheckedUpdateWithoutTalentInputSchema) ]),
});

export const YouTubeChannelUpdateManyWithWhereWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateManyWithWhereWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => YouTubeChannelScalarWhereInputSchema),
  data: z.union([ z.lazy(() => YouTubeChannelUpdateManyMutationInputSchema), z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentInputSchema) ]),
});

export const YouTubeChannelScalarWhereInputSchema: z.ZodType<Prisma.YouTubeChannelScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => YouTubeChannelScalarWhereInputSchema), z.lazy(() => YouTubeChannelScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => YouTubeChannelScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => YouTubeChannelScalarWhereInputSchema), z.lazy(() => YouTubeChannelScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  channelId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  customUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bannerExternalUrl: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  subscriberCount: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  callbackUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ProgramUpsertWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUpsertWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ProgramUpdateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutTalentInputSchema) ]),
  create: z.union([ z.lazy(() => ProgramCreateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTalentInputSchema) ]),
});

export const ProgramUpdateWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUpdateWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateWithoutTalentInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutTalentInputSchema) ]),
});

export const ProgramUpdateManyWithWhereWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithWhereWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => ProgramScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateManyMutationInputSchema), z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentInputSchema) ]),
});

export const ProgramScalarWhereInputSchema: z.ZodType<Prisma.ProgramScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProgramScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProgramScalarWhereInputSchema), z.lazy(() => ProgramScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  videoId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  thumbnail: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  platform: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  scheduledStartTime: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  scheduledEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualStartTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  actualEndTime: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  concurrentViewers: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  viewCount: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  duration: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  talentId: z.union([ z.lazy(() => IntNullableFilterSchema), z.number() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  topicId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export const ProgramUpsertWithWhereUniqueWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ProgramUpdateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutColaboTalentsInputSchema) ]),
  create: z.union([ z.lazy(() => ProgramCreateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutColaboTalentsInputSchema) ]),
});

export const ProgramUpdateWithWhereUniqueWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateWithoutColaboTalentsInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutColaboTalentsInputSchema) ]),
});

export const ProgramUpdateManyWithWhereWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithWhereWithoutColaboTalentsInput> = z.strictObject({
  where: z.lazy(() => ProgramScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateManyMutationInputSchema), z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsInputSchema) ]),
});

export const TalentGroupUpsertWithWhereUniqueWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUpsertWithWhereUniqueWithoutTalentsInput> = z.strictObject({
  where: z.lazy(() => TalentGroupWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => TalentGroupUpdateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedUpdateWithoutTalentsInputSchema) ]),
  create: z.union([ z.lazy(() => TalentGroupCreateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedCreateWithoutTalentsInputSchema) ]),
});

export const TalentGroupUpdateWithWhereUniqueWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUpdateWithWhereUniqueWithoutTalentsInput> = z.strictObject({
  where: z.lazy(() => TalentGroupWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => TalentGroupUpdateWithoutTalentsInputSchema), z.lazy(() => TalentGroupUncheckedUpdateWithoutTalentsInputSchema) ]),
});

export const TalentGroupUpdateManyWithWhereWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUpdateManyWithWhereWithoutTalentsInput> = z.strictObject({
  where: z.lazy(() => TalentGroupScalarWhereInputSchema),
  data: z.union([ z.lazy(() => TalentGroupUpdateManyMutationInputSchema), z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsInputSchema) ]),
});

export const TalentGroupScalarWhereInputSchema: z.ZodType<Prisma.TalentGroupScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TalentGroupScalarWhereInputSchema), z.lazy(() => TalentGroupScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TalentGroupScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TalentGroupScalarWhereInputSchema), z.lazy(() => TalentGroupScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  icon: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateWithoutTalentInputSchema) ]),
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutTalentInputSchema) ]),
});

export const FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithoutTalentInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateWithoutTalentInputSchema) ]),
});

export const FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyWithWhereWithoutTalentInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema),
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyMutationInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentInputSchema) ]),
});

export const FavoriteTalentsOnUsersScalarWhereInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema), z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  talentId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  order: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
});

export const TalentCreateWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentCreateWithoutTalentGroupsInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutTalentGroupsInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutTalentGroupsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema) ]),
});

export const TalentUpsertWithWhereUniqueWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUpsertWithWhereUniqueWithoutTalentGroupsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => TalentUpdateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutTalentGroupsInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTalentGroupsInputSchema) ]),
});

export const TalentUpdateWithWhereUniqueWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUpdateWithWhereUniqueWithoutTalentGroupsInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateWithoutTalentGroupsInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutTalentGroupsInputSchema) ]),
});

export const TalentUpdateManyWithWhereWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUpdateManyWithWhereWithoutTalentGroupsInput> = z.strictObject({
  where: z.lazy(() => TalentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateManyMutationInputSchema), z.lazy(() => TalentUncheckedUpdateManyWithoutTalentGroupsInputSchema) ]),
});

export const FavoriteTalentsOnUsersCreateWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateWithoutUserInput> = z.strictObject({
  order: z.number().int(),
  talent: z.lazy(() => TalentCreateNestedOneWithoutFavoriteTalentsOnUsersInputSchema),
});

export const FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedCreateWithoutUserInput> = z.strictObject({
  talentId: z.number().int(),
  order: z.number().int(),
});

export const FavoriteTalentsOnUsersCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema) ]),
});

export const FavoriteTalentsOnUsersCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const WebPushSubscriptionCreateWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateWithoutUserInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const WebPushSubscriptionUncheckedCreateWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedCreateWithoutUserInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const WebPushSubscriptionCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema) ]),
});

export const WebPushSubscriptionCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.WebPushSubscriptionCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => WebPushSubscriptionCreateManyUserInputSchema), z.lazy(() => WebPushSubscriptionCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const WebPushTopicCreateWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicCreateWithoutUsersInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramCreateNestedManyWithoutTopicInputSchema).optional(),
  talent: z.lazy(() => TalentCreateNestedManyWithoutTopicInputSchema).optional(),
});

export const WebPushTopicUncheckedCreateWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedCreateWithoutUsersInput> = z.strictObject({
  id: z.cuid().optional(),
  topic: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  program: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
  talent: z.lazy(() => TalentUncheckedCreateNestedManyWithoutTopicInputSchema).optional(),
});

export const WebPushTopicCreateOrConnectWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicCreateOrConnectWithoutUsersInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema) ]),
});

export const FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpsertWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => FavoriteTalentsOnUsersCreateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateWithoutUserInputSchema) ]),
});

export const FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateWithoutUserInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateWithoutUserInputSchema) ]),
});

export const FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => FavoriteTalentsOnUsersScalarWhereInputSchema),
  data: z.union([ z.lazy(() => FavoriteTalentsOnUsersUpdateManyMutationInputSchema), z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export const WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpsertWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => WebPushSubscriptionUpdateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => WebPushSubscriptionCreateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedCreateWithoutUserInputSchema) ]),
});

export const WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => WebPushSubscriptionWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => WebPushSubscriptionUpdateWithoutUserInputSchema), z.lazy(() => WebPushSubscriptionUncheckedUpdateWithoutUserInputSchema) ]),
});

export const WebPushSubscriptionUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => WebPushSubscriptionScalarWhereInputSchema),
  data: z.union([ z.lazy(() => WebPushSubscriptionUpdateManyMutationInputSchema), z.lazy(() => WebPushSubscriptionUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export const WebPushSubscriptionScalarWhereInputSchema: z.ZodType<Prisma.WebPushSubscriptionScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushSubscriptionScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushSubscriptionScalarWhereInputSchema), z.lazy(() => WebPushSubscriptionScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  endpoint: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  p256dh: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  auth: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const WebPushTopicUpsertWithWhereUniqueWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUpsertWithWhereUniqueWithoutUsersInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => WebPushTopicUpdateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutUsersInputSchema) ]),
  create: z.union([ z.lazy(() => WebPushTopicCreateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedCreateWithoutUsersInputSchema) ]),
});

export const WebPushTopicUpdateWithWhereUniqueWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUpdateWithWhereUniqueWithoutUsersInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => WebPushTopicUpdateWithoutUsersInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateWithoutUsersInputSchema) ]),
});

export const WebPushTopicUpdateManyWithWhereWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUpdateManyWithWhereWithoutUsersInput> = z.strictObject({
  where: z.lazy(() => WebPushTopicScalarWhereInputSchema),
  data: z.union([ z.lazy(() => WebPushTopicUpdateManyMutationInputSchema), z.lazy(() => WebPushTopicUncheckedUpdateManyWithoutUsersInputSchema) ]),
});

export const WebPushTopicScalarWhereInputSchema: z.ZodType<Prisma.WebPushTopicScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WebPushTopicScalarWhereInputSchema), z.lazy(() => WebPushTopicScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WebPushTopicScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WebPushTopicScalarWhereInputSchema), z.lazy(() => WebPushTopicScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  topic: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const UserCreateWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserCreateWithoutWebPushSubscriptionInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserUncheckedCreateWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutWebPushSubscriptionInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserCreateOrConnectWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutWebPushSubscriptionInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedCreateWithoutWebPushSubscriptionInputSchema) ]),
});

export const UserUpsertWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserUpsertWithoutWebPushSubscriptionInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedUpdateWithoutWebPushSubscriptionInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedCreateWithoutWebPushSubscriptionInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutWebPushSubscriptionInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutWebPushSubscriptionInputSchema), z.lazy(() => UserUncheckedUpdateWithoutWebPushSubscriptionInputSchema) ]),
});

export const UserUpdateWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserUpdateWithoutWebPushSubscriptionInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutWebPushSubscriptionInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutWebPushSubscriptionInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const ProgramCreateWithoutTopicInputSchema: z.ZodType<Prisma.ProgramCreateWithoutTopicInput> = z.strictObject({
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  talent: z.lazy(() => TalentCreateNestedOneWithoutProgramsInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramUncheckedCreateWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUncheckedCreateWithoutTopicInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  talentId: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  colaboTalents: z.lazy(() => TalentUncheckedCreateNestedManyWithoutColaboProgramsInputSchema).optional(),
});

export const ProgramCreateOrConnectWithoutTopicInputSchema: z.ZodType<Prisma.ProgramCreateOrConnectWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema) ]),
});

export const ProgramCreateManyTopicInputEnvelopeSchema: z.ZodType<Prisma.ProgramCreateManyTopicInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ProgramCreateManyTopicInputSchema), z.lazy(() => ProgramCreateManyTopicInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const TalentCreateWithoutTopicInputSchema: z.ZodType<Prisma.TalentCreateWithoutTopicInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutTopicInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutTopicInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutTopicInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema) ]),
});

export const TalentCreateManyTopicInputEnvelopeSchema: z.ZodType<Prisma.TalentCreateManyTopicInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => TalentCreateManyTopicInputSchema), z.lazy(() => TalentCreateManyTopicInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const UserCreateWithoutTopicsInputSchema: z.ZodType<Prisma.UserCreateWithoutTopicsInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersCreateNestedManyWithoutUserInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionCreateNestedManyWithoutUserInputSchema).optional(),
});

export const UserUncheckedCreateWithoutTopicsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutTopicsInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
});

export const UserCreateOrConnectWithoutTopicsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutTopicsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema) ]),
});

export const ProgramUpsertWithWhereUniqueWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUpsertWithWhereUniqueWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ProgramUpdateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutTopicInputSchema) ]),
  create: z.union([ z.lazy(() => ProgramCreateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedCreateWithoutTopicInputSchema) ]),
});

export const ProgramUpdateWithWhereUniqueWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUpdateWithWhereUniqueWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => ProgramWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateWithoutTopicInputSchema), z.lazy(() => ProgramUncheckedUpdateWithoutTopicInputSchema) ]),
});

export const ProgramUpdateManyWithWhereWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUpdateManyWithWhereWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => ProgramScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ProgramUpdateManyMutationInputSchema), z.lazy(() => ProgramUncheckedUpdateManyWithoutTopicInputSchema) ]),
});

export const TalentUpsertWithWhereUniqueWithoutTopicInputSchema: z.ZodType<Prisma.TalentUpsertWithWhereUniqueWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => TalentUpdateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutTopicInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedCreateWithoutTopicInputSchema) ]),
});

export const TalentUpdateWithWhereUniqueWithoutTopicInputSchema: z.ZodType<Prisma.TalentUpdateWithWhereUniqueWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateWithoutTopicInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutTopicInputSchema) ]),
});

export const TalentUpdateManyWithWhereWithoutTopicInputSchema: z.ZodType<Prisma.TalentUpdateManyWithWhereWithoutTopicInput> = z.strictObject({
  where: z.lazy(() => TalentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => TalentUpdateManyMutationInputSchema), z.lazy(() => TalentUncheckedUpdateManyWithoutTopicInputSchema) ]),
});

export const UserUpsertWithWhereUniqueWithoutTopicsInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutTopicsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutTopicsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedCreateWithoutTopicsInputSchema) ]),
});

export const UserUpdateWithWhereUniqueWithoutTopicsInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutTopicsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutTopicsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutTopicsInputSchema) ]),
});

export const UserUpdateManyWithWhereWithoutTopicsInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutTopicsInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutTopicsInputSchema) ]),
});

export const UserScalarWhereInputSchema: z.ZodType<Prisma.UserScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  icon: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  locale: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  theme: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  notificationGerira: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationGeriraMode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const UserCreateWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserCreateWithoutFavoriteTalentsInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserUncheckedCreateWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutFavoriteTalentsInput> = z.strictObject({
  id: z.cuid().optional(),
  email: z.string(),
  name: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  theme: z.string().optional().nullable(),
  notificationGerira: z.boolean().optional(),
  notificationGeriraMode: z.string().optional(),
  notificationMyoshiStartProgram: z.boolean().optional(),
  notificationMyoshiCreateProgram: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedCreateNestedManyWithoutUsersInputSchema).optional(),
});

export const UserCreateOrConnectWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutFavoriteTalentsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFavoriteTalentsInputSchema) ]),
});

export const TalentCreateWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentCreateWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topic: z.lazy(() => WebPushTopicCreateNestedOneWithoutTalentInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupCreateNestedManyWithoutTalentsInputSchema).optional(),
});

export const TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutTalentInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedCreateNestedManyWithoutColaboTalentsInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedCreateNestedManyWithoutTalentsInputSchema).optional(),
});

export const TalentCreateOrConnectWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentCreateOrConnectWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  where: z.lazy(() => TalentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TalentCreateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInputSchema) ]),
});

export const UserUpsertWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserUpsertWithoutFavoriteTalentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFavoriteTalentsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFavoriteTalentsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutFavoriteTalentsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutFavoriteTalentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFavoriteTalentsInputSchema) ]),
});

export const UserUpdateWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserUpdateWithoutFavoriteTalentsInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutFavoriteTalentsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutFavoriteTalentsInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  topics: z.lazy(() => WebPushTopicUncheckedUpdateManyWithoutUsersNestedInputSchema).optional(),
});

export const TalentUpsertWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentUpsertWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  update: z.union([ z.lazy(() => TalentUpdateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutFavoriteTalentsOnUsersInputSchema) ]),
  create: z.union([ z.lazy(() => TalentCreateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedCreateWithoutFavoriteTalentsOnUsersInputSchema) ]),
  where: z.lazy(() => TalentWhereInputSchema).optional(),
});

export const TalentUpdateToOneWithWhereWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentUpdateToOneWithWhereWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  where: z.lazy(() => TalentWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => TalentUpdateWithoutFavoriteTalentsOnUsersInputSchema), z.lazy(() => TalentUncheckedUpdateWithoutFavoriteTalentsOnUsersInputSchema) ]),
});

export const TalentUpdateWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentUpdateWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutFavoriteTalentsOnUsersInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutFavoriteTalentsOnUsersInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
});

export const TalentUpdateWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUpdateWithoutColaboProgramsInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutColaboProgramsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateManyWithoutColaboProgramsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutColaboProgramsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const YouTubeChannelCreateManyTalentInputSchema: z.ZodType<Prisma.YouTubeChannelCreateManyTalentInput> = z.strictObject({
  id: z.number().int().optional(),
  channelId: z.string(),
  customUrl: z.string(),
  title: z.string(),
  icon: z.string(),
  bannerExternalUrl: z.string().optional().nullable(),
  url: z.string(),
  subscriberCount: z.number().int(),
  callbackUrl: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const ProgramCreateManyTalentInputSchema: z.ZodType<Prisma.ProgramCreateManyTalentInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  topicId: z.string().optional().nullable(),
});

export const FavoriteTalentsOnUsersCreateManyTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyTalentInput> = z.strictObject({
  userId: z.string(),
  order: z.number().int(),
});

export const YouTubeChannelUpdateWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUpdateWithoutTalentInput> = z.strictObject({
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const YouTubeChannelUncheckedUpdateWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedUpdateWithoutTalentInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const YouTubeChannelUncheckedUpdateManyWithoutTalentInputSchema: z.ZodType<Prisma.YouTubeChannelUncheckedUpdateManyWithoutTalentInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  channelId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bannerExternalUrl: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subscriberCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  callbackUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ProgramUpdateWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUpdateWithoutTalentInput> = z.strictObject({
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutProgramNestedInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateWithoutTalentInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  colaboTalents: z.lazy(() => TalentUncheckedUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateManyWithoutTalentInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutTalentInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const ProgramUpdateWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUpdateWithoutColaboTalentsInput> = z.strictObject({
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutProgramNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUpdateOneWithoutProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateWithoutColaboTalentsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const ProgramUncheckedUpdateManyWithoutColaboTalentsInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutColaboTalentsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const TalentGroupUpdateWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUpdateWithoutTalentsInput> = z.strictObject({
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentGroupUncheckedUpdateWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUncheckedUpdateWithoutTalentsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentGroupUncheckedUpdateManyWithoutTalentsInputSchema: z.ZodType<Prisma.TalentGroupUncheckedUpdateManyWithoutTalentsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersUpdateWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateWithoutTalentInput> = z.strictObject({
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutFavoriteTalentsNestedInputSchema).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateWithoutTalentInput> = z.strictObject({
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentInput> = z.strictObject({
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentUpdateWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUpdateWithoutTalentGroupsInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.lazy(() => WebPushTopicUpdateOneWithoutTalentNestedInputSchema).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutTalentGroupsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateManyWithoutTalentGroupsInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutTalentGroupsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  topicId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const FavoriteTalentsOnUsersCreateManyUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyUserInput> = z.strictObject({
  talentId: z.number().int(),
  order: z.number().int(),
});

export const WebPushSubscriptionCreateManyUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionCreateManyUserInput> = z.strictObject({
  id: z.cuid().optional(),
  endpoint: z.string(),
  p256dh: z.string(),
  auth: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const FavoriteTalentsOnUsersUpdateWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateWithoutUserInput> = z.strictObject({
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  talent: z.lazy(() => TalentUpdateOneRequiredWithoutFavoriteTalentsOnUsersNestedInputSchema).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateWithoutUserInput> = z.strictObject({
  talentId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserInputSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserInput> = z.strictObject({
  talentId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  order: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionUpdateWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateWithoutUserInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionUncheckedUpdateWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedUpdateWithoutUserInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushSubscriptionUncheckedUpdateManyWithoutUserInputSchema: z.ZodType<Prisma.WebPushSubscriptionUncheckedUpdateManyWithoutUserInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  endpoint: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  p256dh: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  auth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const WebPushTopicUpdateWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUpdateWithoutUsersInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUpdateManyWithoutTopicNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUpdateManyWithoutTopicNestedInputSchema).optional(),
});

export const WebPushTopicUncheckedUpdateWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateWithoutUsersInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  program: z.lazy(() => ProgramUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
  talent: z.lazy(() => TalentUncheckedUpdateManyWithoutTopicNestedInputSchema).optional(),
});

export const WebPushTopicUncheckedUpdateManyWithoutUsersInputSchema: z.ZodType<Prisma.WebPushTopicUncheckedUpdateManyWithoutUsersInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  topic: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ProgramCreateManyTopicInputSchema: z.ZodType<Prisma.ProgramCreateManyTopicInput> = z.strictObject({
  id: z.number().int().optional(),
  videoId: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  thumbnail: z.string(),
  status: z.number().int(),
  platform: z.string(),
  scheduledStartTime: z.coerce.date(),
  scheduledEndTime: z.coerce.date().optional().nullable(),
  actualStartTime: z.coerce.date().optional().nullable(),
  actualEndTime: z.coerce.date().optional().nullable(),
  concurrentViewers: z.number().int().optional().nullable(),
  viewCount: z.number().int().optional().nullable(),
  duration: z.number().int().optional().nullable(),
  talentId: z.number().int().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TalentCreateManyTopicInputSchema: z.ZodType<Prisma.TalentCreateManyTopicInput> = z.strictObject({
  id: z.number().int().optional(),
  nameJp: z.string(),
  nameEn: z.string(),
  birthday: z.coerce.date(),
  debut: z.coerce.date(),
  icon: z.string(),
  youtubeSubscribers: z.number().int().optional(),
  isGraduated: z.boolean().optional(),
  isGroup: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const ProgramUpdateWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUpdateWithoutTopicInput> = z.strictObject({
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  talent: z.lazy(() => TalentUpdateOneWithoutProgramsNestedInputSchema).optional(),
  colaboTalents: z.lazy(() => TalentUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateWithoutTopicInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  colaboTalents: z.lazy(() => TalentUncheckedUpdateManyWithoutColaboProgramsNestedInputSchema).optional(),
});

export const ProgramUncheckedUpdateManyWithoutTopicInputSchema: z.ZodType<Prisma.ProgramUncheckedUpdateManyWithoutTopicInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  videoId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  thumbnail: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  platform: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledStartTime: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  scheduledEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualStartTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  actualEndTime: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  concurrentViewers: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  viewCount: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  duration: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  talentId: z.union([ z.number().int(),z.lazy(() => NullableIntFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TalentUpdateWithoutTopicInputSchema: z.ZodType<Prisma.TalentUpdateWithoutTopicInput> = z.strictObject({
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateWithoutTopicInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateWithoutTopicInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  ytChannels: z.lazy(() => YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  programs: z.lazy(() => ProgramUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
  colaboPrograms: z.lazy(() => ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInputSchema).optional(),
  talentGroups: z.lazy(() => TalentGroupUncheckedUpdateManyWithoutTalentsNestedInputSchema).optional(),
  FavoriteTalentsOnUsers: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutTalentNestedInputSchema).optional(),
});

export const TalentUncheckedUpdateManyWithoutTopicInputSchema: z.ZodType<Prisma.TalentUncheckedUpdateManyWithoutTopicInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  nameJp: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  nameEn: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  birthday: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  debut: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  icon: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  youtubeSubscribers: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  isGraduated: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  isGroup: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUpdateWithoutTopicsInputSchema: z.ZodType<Prisma.UserUpdateWithoutTopicsInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUpdateManyWithoutUserNestedInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUpdateManyWithoutUserNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutTopicsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutTopicsInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  favoriteTalents: z.lazy(() => FavoriteTalentsOnUsersUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  webPushSubscription: z.lazy(() => WebPushSubscriptionUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
});

export const UserUncheckedUpdateManyWithoutTopicsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutTopicsInput> = z.strictObject({
  id: z.union([ z.cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  icon: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  locale: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  theme: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  notificationGerira: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationGeriraMode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiStartProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  notificationMyoshiCreateProgram: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const ProgramFindFirstArgsSchema: z.ZodType<Prisma.ProgramFindFirstArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereInputSchema.optional(), 
  orderBy: z.union([ ProgramOrderByWithRelationInputSchema.array(), ProgramOrderByWithRelationInputSchema ]).optional(),
  cursor: ProgramWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProgramScalarFieldEnumSchema, ProgramScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProgramFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ProgramFindFirstOrThrowArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereInputSchema.optional(), 
  orderBy: z.union([ ProgramOrderByWithRelationInputSchema.array(), ProgramOrderByWithRelationInputSchema ]).optional(),
  cursor: ProgramWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProgramScalarFieldEnumSchema, ProgramScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProgramFindManyArgsSchema: z.ZodType<Prisma.ProgramFindManyArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereInputSchema.optional(), 
  orderBy: z.union([ ProgramOrderByWithRelationInputSchema.array(), ProgramOrderByWithRelationInputSchema ]).optional(),
  cursor: ProgramWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProgramScalarFieldEnumSchema, ProgramScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProgramAggregateArgsSchema: z.ZodType<Prisma.ProgramAggregateArgs> = z.object({
  where: ProgramWhereInputSchema.optional(), 
  orderBy: z.union([ ProgramOrderByWithRelationInputSchema.array(), ProgramOrderByWithRelationInputSchema ]).optional(),
  cursor: ProgramWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ProgramGroupByArgsSchema: z.ZodType<Prisma.ProgramGroupByArgs> = z.object({
  where: ProgramWhereInputSchema.optional(), 
  orderBy: z.union([ ProgramOrderByWithAggregationInputSchema.array(), ProgramOrderByWithAggregationInputSchema ]).optional(),
  by: ProgramScalarFieldEnumSchema.array(), 
  having: ProgramScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ProgramFindUniqueArgsSchema: z.ZodType<Prisma.ProgramFindUniqueArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereUniqueInputSchema, 
}).strict();

export const ProgramFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ProgramFindUniqueOrThrowArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereUniqueInputSchema, 
}).strict();

export const YouTubeChannelFindFirstArgsSchema: z.ZodType<Prisma.YouTubeChannelFindFirstArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereInputSchema.optional(), 
  orderBy: z.union([ YouTubeChannelOrderByWithRelationInputSchema.array(), YouTubeChannelOrderByWithRelationInputSchema ]).optional(),
  cursor: YouTubeChannelWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ YouTubeChannelScalarFieldEnumSchema, YouTubeChannelScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const YouTubeChannelFindFirstOrThrowArgsSchema: z.ZodType<Prisma.YouTubeChannelFindFirstOrThrowArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereInputSchema.optional(), 
  orderBy: z.union([ YouTubeChannelOrderByWithRelationInputSchema.array(), YouTubeChannelOrderByWithRelationInputSchema ]).optional(),
  cursor: YouTubeChannelWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ YouTubeChannelScalarFieldEnumSchema, YouTubeChannelScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const YouTubeChannelFindManyArgsSchema: z.ZodType<Prisma.YouTubeChannelFindManyArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereInputSchema.optional(), 
  orderBy: z.union([ YouTubeChannelOrderByWithRelationInputSchema.array(), YouTubeChannelOrderByWithRelationInputSchema ]).optional(),
  cursor: YouTubeChannelWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ YouTubeChannelScalarFieldEnumSchema, YouTubeChannelScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const YouTubeChannelAggregateArgsSchema: z.ZodType<Prisma.YouTubeChannelAggregateArgs> = z.object({
  where: YouTubeChannelWhereInputSchema.optional(), 
  orderBy: z.union([ YouTubeChannelOrderByWithRelationInputSchema.array(), YouTubeChannelOrderByWithRelationInputSchema ]).optional(),
  cursor: YouTubeChannelWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const YouTubeChannelGroupByArgsSchema: z.ZodType<Prisma.YouTubeChannelGroupByArgs> = z.object({
  where: YouTubeChannelWhereInputSchema.optional(), 
  orderBy: z.union([ YouTubeChannelOrderByWithAggregationInputSchema.array(), YouTubeChannelOrderByWithAggregationInputSchema ]).optional(),
  by: YouTubeChannelScalarFieldEnumSchema.array(), 
  having: YouTubeChannelScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const YouTubeChannelFindUniqueArgsSchema: z.ZodType<Prisma.YouTubeChannelFindUniqueArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereUniqueInputSchema, 
}).strict();

export const YouTubeChannelFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.YouTubeChannelFindUniqueOrThrowArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereUniqueInputSchema, 
}).strict();

export const TalentFindFirstArgsSchema: z.ZodType<Prisma.TalentFindFirstArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereInputSchema.optional(), 
  orderBy: z.union([ TalentOrderByWithRelationInputSchema.array(), TalentOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentScalarFieldEnumSchema, TalentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.TalentFindFirstOrThrowArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereInputSchema.optional(), 
  orderBy: z.union([ TalentOrderByWithRelationInputSchema.array(), TalentOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentScalarFieldEnumSchema, TalentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentFindManyArgsSchema: z.ZodType<Prisma.TalentFindManyArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereInputSchema.optional(), 
  orderBy: z.union([ TalentOrderByWithRelationInputSchema.array(), TalentOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentScalarFieldEnumSchema, TalentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentAggregateArgsSchema: z.ZodType<Prisma.TalentAggregateArgs> = z.object({
  where: TalentWhereInputSchema.optional(), 
  orderBy: z.union([ TalentOrderByWithRelationInputSchema.array(), TalentOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TalentGroupByArgsSchema: z.ZodType<Prisma.TalentGroupByArgs> = z.object({
  where: TalentWhereInputSchema.optional(), 
  orderBy: z.union([ TalentOrderByWithAggregationInputSchema.array(), TalentOrderByWithAggregationInputSchema ]).optional(),
  by: TalentScalarFieldEnumSchema.array(), 
  having: TalentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TalentFindUniqueArgsSchema: z.ZodType<Prisma.TalentFindUniqueArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereUniqueInputSchema, 
}).strict();

export const TalentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.TalentFindUniqueOrThrowArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereUniqueInputSchema, 
}).strict();

export const TalentGroupFindFirstArgsSchema: z.ZodType<Prisma.TalentGroupFindFirstArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereInputSchema.optional(), 
  orderBy: z.union([ TalentGroupOrderByWithRelationInputSchema.array(), TalentGroupOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentGroupWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentGroupScalarFieldEnumSchema, TalentGroupScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentGroupFindFirstOrThrowArgsSchema: z.ZodType<Prisma.TalentGroupFindFirstOrThrowArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereInputSchema.optional(), 
  orderBy: z.union([ TalentGroupOrderByWithRelationInputSchema.array(), TalentGroupOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentGroupWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentGroupScalarFieldEnumSchema, TalentGroupScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentGroupFindManyArgsSchema: z.ZodType<Prisma.TalentGroupFindManyArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereInputSchema.optional(), 
  orderBy: z.union([ TalentGroupOrderByWithRelationInputSchema.array(), TalentGroupOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentGroupWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TalentGroupScalarFieldEnumSchema, TalentGroupScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TalentGroupAggregateArgsSchema: z.ZodType<Prisma.TalentGroupAggregateArgs> = z.object({
  where: TalentGroupWhereInputSchema.optional(), 
  orderBy: z.union([ TalentGroupOrderByWithRelationInputSchema.array(), TalentGroupOrderByWithRelationInputSchema ]).optional(),
  cursor: TalentGroupWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TalentGroupGroupByArgsSchema: z.ZodType<Prisma.TalentGroupGroupByArgs> = z.object({
  where: TalentGroupWhereInputSchema.optional(), 
  orderBy: z.union([ TalentGroupOrderByWithAggregationInputSchema.array(), TalentGroupOrderByWithAggregationInputSchema ]).optional(),
  by: TalentGroupScalarFieldEnumSchema.array(), 
  having: TalentGroupScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TalentGroupFindUniqueArgsSchema: z.ZodType<Prisma.TalentGroupFindUniqueArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereUniqueInputSchema, 
}).strict();

export const TalentGroupFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.TalentGroupFindUniqueOrThrowArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereUniqueInputSchema, 
}).strict();

export const UserFindFirstArgsSchema: z.ZodType<Prisma.UserFindFirstArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserFindFirstOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindManyArgsSchema: z.ZodType<Prisma.UserFindManyArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserAggregateArgsSchema: z.ZodType<Prisma.UserAggregateArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserGroupByArgsSchema: z.ZodType<Prisma.UserGroupByArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithAggregationInputSchema.array(), UserOrderByWithAggregationInputSchema ]).optional(),
  by: UserScalarFieldEnumSchema.array(), 
  having: UserScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserFindUniqueArgsSchema: z.ZodType<Prisma.UserFindUniqueArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.UserFindUniqueOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const WebPushSubscriptionFindFirstArgsSchema: z.ZodType<Prisma.WebPushSubscriptionFindFirstArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushSubscriptionOrderByWithRelationInputSchema.array(), WebPushSubscriptionOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushSubscriptionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushSubscriptionScalarFieldEnumSchema, WebPushSubscriptionScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushSubscriptionFindFirstOrThrowArgsSchema: z.ZodType<Prisma.WebPushSubscriptionFindFirstOrThrowArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushSubscriptionOrderByWithRelationInputSchema.array(), WebPushSubscriptionOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushSubscriptionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushSubscriptionScalarFieldEnumSchema, WebPushSubscriptionScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushSubscriptionFindManyArgsSchema: z.ZodType<Prisma.WebPushSubscriptionFindManyArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushSubscriptionOrderByWithRelationInputSchema.array(), WebPushSubscriptionOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushSubscriptionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushSubscriptionScalarFieldEnumSchema, WebPushSubscriptionScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushSubscriptionAggregateArgsSchema: z.ZodType<Prisma.WebPushSubscriptionAggregateArgs> = z.object({
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushSubscriptionOrderByWithRelationInputSchema.array(), WebPushSubscriptionOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushSubscriptionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const WebPushSubscriptionGroupByArgsSchema: z.ZodType<Prisma.WebPushSubscriptionGroupByArgs> = z.object({
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushSubscriptionOrderByWithAggregationInputSchema.array(), WebPushSubscriptionOrderByWithAggregationInputSchema ]).optional(),
  by: WebPushSubscriptionScalarFieldEnumSchema.array(), 
  having: WebPushSubscriptionScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const WebPushSubscriptionFindUniqueArgsSchema: z.ZodType<Prisma.WebPushSubscriptionFindUniqueArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereUniqueInputSchema, 
}).strict();

export const WebPushSubscriptionFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.WebPushSubscriptionFindUniqueOrThrowArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereUniqueInputSchema, 
}).strict();

export const WebPushTopicFindFirstArgsSchema: z.ZodType<Prisma.WebPushTopicFindFirstArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushTopicOrderByWithRelationInputSchema.array(), WebPushTopicOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushTopicWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushTopicScalarFieldEnumSchema, WebPushTopicScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushTopicFindFirstOrThrowArgsSchema: z.ZodType<Prisma.WebPushTopicFindFirstOrThrowArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushTopicOrderByWithRelationInputSchema.array(), WebPushTopicOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushTopicWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushTopicScalarFieldEnumSchema, WebPushTopicScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushTopicFindManyArgsSchema: z.ZodType<Prisma.WebPushTopicFindManyArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushTopicOrderByWithRelationInputSchema.array(), WebPushTopicOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushTopicWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WebPushTopicScalarFieldEnumSchema, WebPushTopicScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const WebPushTopicAggregateArgsSchema: z.ZodType<Prisma.WebPushTopicAggregateArgs> = z.object({
  where: WebPushTopicWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushTopicOrderByWithRelationInputSchema.array(), WebPushTopicOrderByWithRelationInputSchema ]).optional(),
  cursor: WebPushTopicWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const WebPushTopicGroupByArgsSchema: z.ZodType<Prisma.WebPushTopicGroupByArgs> = z.object({
  where: WebPushTopicWhereInputSchema.optional(), 
  orderBy: z.union([ WebPushTopicOrderByWithAggregationInputSchema.array(), WebPushTopicOrderByWithAggregationInputSchema ]).optional(),
  by: WebPushTopicScalarFieldEnumSchema.array(), 
  having: WebPushTopicScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const WebPushTopicFindUniqueArgsSchema: z.ZodType<Prisma.WebPushTopicFindUniqueArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereUniqueInputSchema, 
}).strict();

export const WebPushTopicFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.WebPushTopicFindUniqueOrThrowArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereUniqueInputSchema, 
}).strict();

export const FavoriteTalentsOnUsersFindFirstArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersFindFirstArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  orderBy: z.union([ FavoriteTalentsOnUsersOrderByWithRelationInputSchema.array(), FavoriteTalentsOnUsersOrderByWithRelationInputSchema ]).optional(),
  cursor: FavoriteTalentsOnUsersWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ FavoriteTalentsOnUsersScalarFieldEnumSchema, FavoriteTalentsOnUsersScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const FavoriteTalentsOnUsersFindFirstOrThrowArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersFindFirstOrThrowArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  orderBy: z.union([ FavoriteTalentsOnUsersOrderByWithRelationInputSchema.array(), FavoriteTalentsOnUsersOrderByWithRelationInputSchema ]).optional(),
  cursor: FavoriteTalentsOnUsersWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ FavoriteTalentsOnUsersScalarFieldEnumSchema, FavoriteTalentsOnUsersScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const FavoriteTalentsOnUsersFindManyArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersFindManyArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  orderBy: z.union([ FavoriteTalentsOnUsersOrderByWithRelationInputSchema.array(), FavoriteTalentsOnUsersOrderByWithRelationInputSchema ]).optional(),
  cursor: FavoriteTalentsOnUsersWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ FavoriteTalentsOnUsersScalarFieldEnumSchema, FavoriteTalentsOnUsersScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const FavoriteTalentsOnUsersAggregateArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersAggregateArgs> = z.object({
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  orderBy: z.union([ FavoriteTalentsOnUsersOrderByWithRelationInputSchema.array(), FavoriteTalentsOnUsersOrderByWithRelationInputSchema ]).optional(),
  cursor: FavoriteTalentsOnUsersWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const FavoriteTalentsOnUsersGroupByArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersGroupByArgs> = z.object({
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  orderBy: z.union([ FavoriteTalentsOnUsersOrderByWithAggregationInputSchema.array(), FavoriteTalentsOnUsersOrderByWithAggregationInputSchema ]).optional(),
  by: FavoriteTalentsOnUsersScalarFieldEnumSchema.array(), 
  having: FavoriteTalentsOnUsersScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const FavoriteTalentsOnUsersFindUniqueArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersFindUniqueArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereUniqueInputSchema, 
}).strict();

export const FavoriteTalentsOnUsersFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersFindUniqueOrThrowArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereUniqueInputSchema, 
}).strict();

export const ProgramCreateArgsSchema: z.ZodType<Prisma.ProgramCreateArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  data: z.union([ ProgramCreateInputSchema, ProgramUncheckedCreateInputSchema ]),
}).strict();

export const ProgramUpsertArgsSchema: z.ZodType<Prisma.ProgramUpsertArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereUniqueInputSchema, 
  create: z.union([ ProgramCreateInputSchema, ProgramUncheckedCreateInputSchema ]),
  update: z.union([ ProgramUpdateInputSchema, ProgramUncheckedUpdateInputSchema ]),
}).strict();

export const ProgramCreateManyArgsSchema: z.ZodType<Prisma.ProgramCreateManyArgs> = z.object({
  data: z.union([ ProgramCreateManyInputSchema, ProgramCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ProgramCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ProgramCreateManyAndReturnArgs> = z.object({
  data: z.union([ ProgramCreateManyInputSchema, ProgramCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ProgramDeleteArgsSchema: z.ZodType<Prisma.ProgramDeleteArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  where: ProgramWhereUniqueInputSchema, 
}).strict();

export const ProgramUpdateArgsSchema: z.ZodType<Prisma.ProgramUpdateArgs> = z.object({
  select: ProgramSelectSchema.optional(),
  include: ProgramIncludeSchema.optional(),
  data: z.union([ ProgramUpdateInputSchema, ProgramUncheckedUpdateInputSchema ]),
  where: ProgramWhereUniqueInputSchema, 
}).strict();

export const ProgramUpdateManyArgsSchema: z.ZodType<Prisma.ProgramUpdateManyArgs> = z.object({
  data: z.union([ ProgramUpdateManyMutationInputSchema, ProgramUncheckedUpdateManyInputSchema ]),
  where: ProgramWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ProgramUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.ProgramUpdateManyAndReturnArgs> = z.object({
  data: z.union([ ProgramUpdateManyMutationInputSchema, ProgramUncheckedUpdateManyInputSchema ]),
  where: ProgramWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ProgramDeleteManyArgsSchema: z.ZodType<Prisma.ProgramDeleteManyArgs> = z.object({
  where: ProgramWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const YouTubeChannelCreateArgsSchema: z.ZodType<Prisma.YouTubeChannelCreateArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  data: z.union([ YouTubeChannelCreateInputSchema, YouTubeChannelUncheckedCreateInputSchema ]),
}).strict();

export const YouTubeChannelUpsertArgsSchema: z.ZodType<Prisma.YouTubeChannelUpsertArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereUniqueInputSchema, 
  create: z.union([ YouTubeChannelCreateInputSchema, YouTubeChannelUncheckedCreateInputSchema ]),
  update: z.union([ YouTubeChannelUpdateInputSchema, YouTubeChannelUncheckedUpdateInputSchema ]),
}).strict();

export const YouTubeChannelCreateManyArgsSchema: z.ZodType<Prisma.YouTubeChannelCreateManyArgs> = z.object({
  data: z.union([ YouTubeChannelCreateManyInputSchema, YouTubeChannelCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const YouTubeChannelCreateManyAndReturnArgsSchema: z.ZodType<Prisma.YouTubeChannelCreateManyAndReturnArgs> = z.object({
  data: z.union([ YouTubeChannelCreateManyInputSchema, YouTubeChannelCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const YouTubeChannelDeleteArgsSchema: z.ZodType<Prisma.YouTubeChannelDeleteArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  where: YouTubeChannelWhereUniqueInputSchema, 
}).strict();

export const YouTubeChannelUpdateArgsSchema: z.ZodType<Prisma.YouTubeChannelUpdateArgs> = z.object({
  select: YouTubeChannelSelectSchema.optional(),
  include: YouTubeChannelIncludeSchema.optional(),
  data: z.union([ YouTubeChannelUpdateInputSchema, YouTubeChannelUncheckedUpdateInputSchema ]),
  where: YouTubeChannelWhereUniqueInputSchema, 
}).strict();

export const YouTubeChannelUpdateManyArgsSchema: z.ZodType<Prisma.YouTubeChannelUpdateManyArgs> = z.object({
  data: z.union([ YouTubeChannelUpdateManyMutationInputSchema, YouTubeChannelUncheckedUpdateManyInputSchema ]),
  where: YouTubeChannelWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const YouTubeChannelUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.YouTubeChannelUpdateManyAndReturnArgs> = z.object({
  data: z.union([ YouTubeChannelUpdateManyMutationInputSchema, YouTubeChannelUncheckedUpdateManyInputSchema ]),
  where: YouTubeChannelWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const YouTubeChannelDeleteManyArgsSchema: z.ZodType<Prisma.YouTubeChannelDeleteManyArgs> = z.object({
  where: YouTubeChannelWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentCreateArgsSchema: z.ZodType<Prisma.TalentCreateArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  data: z.union([ TalentCreateInputSchema, TalentUncheckedCreateInputSchema ]),
}).strict();

export const TalentUpsertArgsSchema: z.ZodType<Prisma.TalentUpsertArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereUniqueInputSchema, 
  create: z.union([ TalentCreateInputSchema, TalentUncheckedCreateInputSchema ]),
  update: z.union([ TalentUpdateInputSchema, TalentUncheckedUpdateInputSchema ]),
}).strict();

export const TalentCreateManyArgsSchema: z.ZodType<Prisma.TalentCreateManyArgs> = z.object({
  data: z.union([ TalentCreateManyInputSchema, TalentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TalentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.TalentCreateManyAndReturnArgs> = z.object({
  data: z.union([ TalentCreateManyInputSchema, TalentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TalentDeleteArgsSchema: z.ZodType<Prisma.TalentDeleteArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  where: TalentWhereUniqueInputSchema, 
}).strict();

export const TalentUpdateArgsSchema: z.ZodType<Prisma.TalentUpdateArgs> = z.object({
  select: TalentSelectSchema.optional(),
  include: TalentIncludeSchema.optional(),
  data: z.union([ TalentUpdateInputSchema, TalentUncheckedUpdateInputSchema ]),
  where: TalentWhereUniqueInputSchema, 
}).strict();

export const TalentUpdateManyArgsSchema: z.ZodType<Prisma.TalentUpdateManyArgs> = z.object({
  data: z.union([ TalentUpdateManyMutationInputSchema, TalentUncheckedUpdateManyInputSchema ]),
  where: TalentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.TalentUpdateManyAndReturnArgs> = z.object({
  data: z.union([ TalentUpdateManyMutationInputSchema, TalentUncheckedUpdateManyInputSchema ]),
  where: TalentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentDeleteManyArgsSchema: z.ZodType<Prisma.TalentDeleteManyArgs> = z.object({
  where: TalentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentGroupCreateArgsSchema: z.ZodType<Prisma.TalentGroupCreateArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  data: z.union([ TalentGroupCreateInputSchema, TalentGroupUncheckedCreateInputSchema ]),
}).strict();

export const TalentGroupUpsertArgsSchema: z.ZodType<Prisma.TalentGroupUpsertArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereUniqueInputSchema, 
  create: z.union([ TalentGroupCreateInputSchema, TalentGroupUncheckedCreateInputSchema ]),
  update: z.union([ TalentGroupUpdateInputSchema, TalentGroupUncheckedUpdateInputSchema ]),
}).strict();

export const TalentGroupCreateManyArgsSchema: z.ZodType<Prisma.TalentGroupCreateManyArgs> = z.object({
  data: z.union([ TalentGroupCreateManyInputSchema, TalentGroupCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TalentGroupCreateManyAndReturnArgsSchema: z.ZodType<Prisma.TalentGroupCreateManyAndReturnArgs> = z.object({
  data: z.union([ TalentGroupCreateManyInputSchema, TalentGroupCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TalentGroupDeleteArgsSchema: z.ZodType<Prisma.TalentGroupDeleteArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  where: TalentGroupWhereUniqueInputSchema, 
}).strict();

export const TalentGroupUpdateArgsSchema: z.ZodType<Prisma.TalentGroupUpdateArgs> = z.object({
  select: TalentGroupSelectSchema.optional(),
  include: TalentGroupIncludeSchema.optional(),
  data: z.union([ TalentGroupUpdateInputSchema, TalentGroupUncheckedUpdateInputSchema ]),
  where: TalentGroupWhereUniqueInputSchema, 
}).strict();

export const TalentGroupUpdateManyArgsSchema: z.ZodType<Prisma.TalentGroupUpdateManyArgs> = z.object({
  data: z.union([ TalentGroupUpdateManyMutationInputSchema, TalentGroupUncheckedUpdateManyInputSchema ]),
  where: TalentGroupWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentGroupUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.TalentGroupUpdateManyAndReturnArgs> = z.object({
  data: z.union([ TalentGroupUpdateManyMutationInputSchema, TalentGroupUncheckedUpdateManyInputSchema ]),
  where: TalentGroupWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TalentGroupDeleteManyArgsSchema: z.ZodType<Prisma.TalentGroupDeleteManyArgs> = z.object({
  where: TalentGroupWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const UserCreateArgsSchema: z.ZodType<Prisma.UserCreateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
}).strict();

export const UserUpsertArgsSchema: z.ZodType<Prisma.UserUpsertArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
  create: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
  update: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
}).strict();

export const UserCreateManyArgsSchema: z.ZodType<Prisma.UserCreateManyArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserCreateManyAndReturnArgsSchema: z.ZodType<Prisma.UserCreateManyAndReturnArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserDeleteArgsSchema: z.ZodType<Prisma.UserDeleteArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateArgsSchema: z.ZodType<Prisma.UserUpdateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateManyArgsSchema: z.ZodType<Prisma.UserUpdateManyArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema, UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const UserUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.UserUpdateManyAndReturnArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema, UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const UserDeleteManyArgsSchema: z.ZodType<Prisma.UserDeleteManyArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushSubscriptionCreateArgsSchema: z.ZodType<Prisma.WebPushSubscriptionCreateArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  data: z.union([ WebPushSubscriptionCreateInputSchema, WebPushSubscriptionUncheckedCreateInputSchema ]),
}).strict();

export const WebPushSubscriptionUpsertArgsSchema: z.ZodType<Prisma.WebPushSubscriptionUpsertArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereUniqueInputSchema, 
  create: z.union([ WebPushSubscriptionCreateInputSchema, WebPushSubscriptionUncheckedCreateInputSchema ]),
  update: z.union([ WebPushSubscriptionUpdateInputSchema, WebPushSubscriptionUncheckedUpdateInputSchema ]),
}).strict();

export const WebPushSubscriptionCreateManyArgsSchema: z.ZodType<Prisma.WebPushSubscriptionCreateManyArgs> = z.object({
  data: z.union([ WebPushSubscriptionCreateManyInputSchema, WebPushSubscriptionCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const WebPushSubscriptionCreateManyAndReturnArgsSchema: z.ZodType<Prisma.WebPushSubscriptionCreateManyAndReturnArgs> = z.object({
  data: z.union([ WebPushSubscriptionCreateManyInputSchema, WebPushSubscriptionCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const WebPushSubscriptionDeleteArgsSchema: z.ZodType<Prisma.WebPushSubscriptionDeleteArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  where: WebPushSubscriptionWhereUniqueInputSchema, 
}).strict();

export const WebPushSubscriptionUpdateArgsSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateArgs> = z.object({
  select: WebPushSubscriptionSelectSchema.optional(),
  include: WebPushSubscriptionIncludeSchema.optional(),
  data: z.union([ WebPushSubscriptionUpdateInputSchema, WebPushSubscriptionUncheckedUpdateInputSchema ]),
  where: WebPushSubscriptionWhereUniqueInputSchema, 
}).strict();

export const WebPushSubscriptionUpdateManyArgsSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateManyArgs> = z.object({
  data: z.union([ WebPushSubscriptionUpdateManyMutationInputSchema, WebPushSubscriptionUncheckedUpdateManyInputSchema ]),
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushSubscriptionUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.WebPushSubscriptionUpdateManyAndReturnArgs> = z.object({
  data: z.union([ WebPushSubscriptionUpdateManyMutationInputSchema, WebPushSubscriptionUncheckedUpdateManyInputSchema ]),
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushSubscriptionDeleteManyArgsSchema: z.ZodType<Prisma.WebPushSubscriptionDeleteManyArgs> = z.object({
  where: WebPushSubscriptionWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushTopicCreateArgsSchema: z.ZodType<Prisma.WebPushTopicCreateArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  data: z.union([ WebPushTopicCreateInputSchema, WebPushTopicUncheckedCreateInputSchema ]),
}).strict();

export const WebPushTopicUpsertArgsSchema: z.ZodType<Prisma.WebPushTopicUpsertArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereUniqueInputSchema, 
  create: z.union([ WebPushTopicCreateInputSchema, WebPushTopicUncheckedCreateInputSchema ]),
  update: z.union([ WebPushTopicUpdateInputSchema, WebPushTopicUncheckedUpdateInputSchema ]),
}).strict();

export const WebPushTopicCreateManyArgsSchema: z.ZodType<Prisma.WebPushTopicCreateManyArgs> = z.object({
  data: z.union([ WebPushTopicCreateManyInputSchema, WebPushTopicCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const WebPushTopicCreateManyAndReturnArgsSchema: z.ZodType<Prisma.WebPushTopicCreateManyAndReturnArgs> = z.object({
  data: z.union([ WebPushTopicCreateManyInputSchema, WebPushTopicCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const WebPushTopicDeleteArgsSchema: z.ZodType<Prisma.WebPushTopicDeleteArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  where: WebPushTopicWhereUniqueInputSchema, 
}).strict();

export const WebPushTopicUpdateArgsSchema: z.ZodType<Prisma.WebPushTopicUpdateArgs> = z.object({
  select: WebPushTopicSelectSchema.optional(),
  include: WebPushTopicIncludeSchema.optional(),
  data: z.union([ WebPushTopicUpdateInputSchema, WebPushTopicUncheckedUpdateInputSchema ]),
  where: WebPushTopicWhereUniqueInputSchema, 
}).strict();

export const WebPushTopicUpdateManyArgsSchema: z.ZodType<Prisma.WebPushTopicUpdateManyArgs> = z.object({
  data: z.union([ WebPushTopicUpdateManyMutationInputSchema, WebPushTopicUncheckedUpdateManyInputSchema ]),
  where: WebPushTopicWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushTopicUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.WebPushTopicUpdateManyAndReturnArgs> = z.object({
  data: z.union([ WebPushTopicUpdateManyMutationInputSchema, WebPushTopicUncheckedUpdateManyInputSchema ]),
  where: WebPushTopicWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const WebPushTopicDeleteManyArgsSchema: z.ZodType<Prisma.WebPushTopicDeleteManyArgs> = z.object({
  where: WebPushTopicWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const FavoriteTalentsOnUsersCreateArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  data: z.union([ FavoriteTalentsOnUsersCreateInputSchema, FavoriteTalentsOnUsersUncheckedCreateInputSchema ]),
}).strict();

export const FavoriteTalentsOnUsersUpsertArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpsertArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereUniqueInputSchema, 
  create: z.union([ FavoriteTalentsOnUsersCreateInputSchema, FavoriteTalentsOnUsersUncheckedCreateInputSchema ]),
  update: z.union([ FavoriteTalentsOnUsersUpdateInputSchema, FavoriteTalentsOnUsersUncheckedUpdateInputSchema ]),
}).strict();

export const FavoriteTalentsOnUsersCreateManyArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyArgs> = z.object({
  data: z.union([ FavoriteTalentsOnUsersCreateManyInputSchema, FavoriteTalentsOnUsersCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const FavoriteTalentsOnUsersCreateManyAndReturnArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersCreateManyAndReturnArgs> = z.object({
  data: z.union([ FavoriteTalentsOnUsersCreateManyInputSchema, FavoriteTalentsOnUsersCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const FavoriteTalentsOnUsersDeleteArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersDeleteArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  where: FavoriteTalentsOnUsersWhereUniqueInputSchema, 
}).strict();

export const FavoriteTalentsOnUsersUpdateArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateArgs> = z.object({
  select: FavoriteTalentsOnUsersSelectSchema.optional(),
  include: FavoriteTalentsOnUsersIncludeSchema.optional(),
  data: z.union([ FavoriteTalentsOnUsersUpdateInputSchema, FavoriteTalentsOnUsersUncheckedUpdateInputSchema ]),
  where: FavoriteTalentsOnUsersWhereUniqueInputSchema, 
}).strict();

export const FavoriteTalentsOnUsersUpdateManyArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyArgs> = z.object({
  data: z.union([ FavoriteTalentsOnUsersUpdateManyMutationInputSchema, FavoriteTalentsOnUsersUncheckedUpdateManyInputSchema ]),
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const FavoriteTalentsOnUsersUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersUpdateManyAndReturnArgs> = z.object({
  data: z.union([ FavoriteTalentsOnUsersUpdateManyMutationInputSchema, FavoriteTalentsOnUsersUncheckedUpdateManyInputSchema ]),
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const FavoriteTalentsOnUsersDeleteManyArgsSchema: z.ZodType<Prisma.FavoriteTalentsOnUsersDeleteManyArgs> = z.object({
  where: FavoriteTalentsOnUsersWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();