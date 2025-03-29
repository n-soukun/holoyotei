
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime,
  createParam,
} = require('./runtime/wasm.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 6.5.0
 * Query Engine version: 173f8d54f8d52e692c7e27e72a88314ec7aeff60
 */
Prisma.prismaVersion = {
  client: "6.5.0",
  engine: "173f8d54f8d52e692c7e27e72a88314ec7aeff60"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}





/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.ProgramScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  title: 'title',
  description: 'description',
  url: 'url',
  thumbnail: 'thumbnail',
  status: 'status',
  platform: 'platform',
  scheduledStartTime: 'scheduledStartTime',
  scheduledEndTime: 'scheduledEndTime',
  actualStartTime: 'actualStartTime',
  actualEndTime: 'actualEndTime',
  concurrentViewers: 'concurrentViewers',
  viewCount: 'viewCount',
  duration: 'duration',
  talentId: 'talentId',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.YouTubeChannelScalarFieldEnum = {
  id: 'id',
  channelId: 'channelId',
  customUrl: 'customUrl',
  talentId: 'talentId',
  title: 'title',
  icon: 'icon',
  bannerExternalUrl: 'bannerExternalUrl',
  url: 'url',
  subscriberCount: 'subscriberCount',
  callbackUrl: 'callbackUrl',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.TalentScalarFieldEnum = {
  id: 'id',
  nameJp: 'nameJp',
  nameEn: 'nameEn',
  birthday: 'birthday',
  debut: 'debut',
  icon: 'icon',
  youtubeSubscribers: 'youtubeSubscribers',
  isGraduated: 'isGraduated',
  isGroup: 'isGroup',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.TalentGroupScalarFieldEnum = {
  id: 'id',
  name: 'name',
  icon: 'icon',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  Program: 'Program',
  YouTubeChannel: 'YouTubeChannel',
  Talent: 'Talent',
  TalentGroup: 'TalentGroup'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "C:\\Users\\soush\\workspace\\holoyotei-api\\src\\infra\\db\\prisma\\generated\\client",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "windows",
        "native": true
      }
    ],
    "previewFeatures": [
      "driverAdapters"
    ],
    "sourceFilePath": "C:\\Users\\soush\\workspace\\holoyotei-api\\src\\infra\\db\\prisma\\schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../../../../../.env"
  },
  "relativePath": "../..",
  "clientVersion": "6.5.0",
  "engineVersion": "173f8d54f8d52e692c7e27e72a88314ec7aeff60",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\ngenerator client {\n  provider        = \"prisma-client-js\"\n  previewFeatures = [\"driverAdapters\"]\n  output          = \"./generated/client\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n}\n\nmodel Program {\n  id                 Int       @id @default(autoincrement())\n  videoId            String    @unique\n  title              String\n  description        String\n  url                String\n  thumbnail          String\n  status             Int\n  platform           String\n  scheduledStartTime DateTime\n  scheduledEndTime   DateTime?\n  actualStartTime    DateTime?\n  actualEndTime      DateTime?\n  concurrentViewers  Int?\n  viewCount          Int?\n  duration           Int?\n  talentId           Int?\n  createdAt          DateTime  @default(now())\n  updatedAt          DateTime  @updatedAt\n\n  talent        Talent?  @relation(\"TalentsPrograms\", fields: [talentId], references: [id])\n  colaboTalents Talent[] @relation(\"TalentsColaboPrograms\")\n}\n\nmodel YouTubeChannel {\n  id                Int      @id @default(autoincrement())\n  channelId         String   @unique\n  customUrl         String   @unique\n  talentId          Int?\n  title             String\n  icon              String\n  bannerExternalUrl String?\n  url               String\n  subscriberCount   Int\n  callbackUrl       String\n  createdAt         DateTime @default(now())\n  updatedAt         DateTime @updatedAt\n\n  talent Talent? @relation(fields: [talentId], references: [id])\n}\n\nmodel Talent {\n  id                 Int      @id @default(autoincrement())\n  nameJp             String   @unique\n  nameEn             String   @unique\n  birthday           DateTime // 年は2016年に固定\n  debut              DateTime\n  icon               String\n  youtubeSubscribers Int      @default(0)\n  isGraduated        Boolean  @default(false)\n  isGroup            Boolean  @default(false)\n  createdAt          DateTime @default(now())\n  updatedAt          DateTime @updatedAt\n\n  ytChannels     YouTubeChannel[]\n  programs       Program[]        @relation(\"TalentsPrograms\")\n  colaboPrograms Program[]        @relation(\"TalentsColaboPrograms\")\n  talentGroups   TalentGroup[]\n}\n\nmodel TalentGroup {\n  id        Int      @id @default(autoincrement())\n  name      String\n  icon      String\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  talents Talent[]\n}\n",
  "inlineSchemaHash": "8d1d803adcf96f6d15d648f4f92f467b25d8c81e5de249c55faa5a4b219efed5",
  "copyEngine": true
}
config.dirname = '/'

config.runtimeDataModel = JSON.parse("{\"models\":{\"Program\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"videoId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"url\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"thumbnail\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"platform\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"scheduledStartTime\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"scheduledEndTime\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"actualStartTime\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"actualEndTime\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"concurrentViewers\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"viewCount\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"duration\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"talentId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"talent\",\"kind\":\"object\",\"type\":\"Talent\",\"relationName\":\"TalentsPrograms\"},{\"name\":\"colaboTalents\",\"kind\":\"object\",\"type\":\"Talent\",\"relationName\":\"TalentsColaboPrograms\"}],\"dbName\":null},\"YouTubeChannel\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"channelId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customUrl\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"talentId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"icon\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"bannerExternalUrl\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"url\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"subscriberCount\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"callbackUrl\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"talent\",\"kind\":\"object\",\"type\":\"Talent\",\"relationName\":\"TalentToYouTubeChannel\"}],\"dbName\":null},\"Talent\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nameJp\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nameEn\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"birthday\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"debut\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"icon\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"youtubeSubscribers\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"isGraduated\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"isGroup\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"ytChannels\",\"kind\":\"object\",\"type\":\"YouTubeChannel\",\"relationName\":\"TalentToYouTubeChannel\"},{\"name\":\"programs\",\"kind\":\"object\",\"type\":\"Program\",\"relationName\":\"TalentsPrograms\"},{\"name\":\"colaboPrograms\",\"kind\":\"object\",\"type\":\"Program\",\"relationName\":\"TalentsColaboPrograms\"},{\"name\":\"talentGroups\",\"kind\":\"object\",\"type\":\"TalentGroup\",\"relationName\":\"TalentToTalentGroup\"}],\"dbName\":null},\"TalentGroup\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"icon\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"talents\",\"kind\":\"object\",\"type\":\"Talent\",\"relationName\":\"TalentToTalentGroup\"}],\"dbName\":null}},\"enums\":{},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = {
  getRuntime: () => require('./query_engine_bg.js'),
  getQueryEngineWasmModule: async () => {
    const loader = (await import('#wasm-engine-loader')).default
    const engine = (await loader).default
    return engine 
  }
}
config.compilerWasm = undefined

config.injectableEdgeEnv = () => ({
  parsed: {
    DATABASE_URL: typeof globalThis !== 'undefined' && globalThis['DATABASE_URL'] || typeof process !== 'undefined' && process.env && process.env.DATABASE_URL || undefined
  }
})

if (typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined) {
  Debug.enable(typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined)
}

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

