
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Program
 * 
 */
export type Program = $Result.DefaultSelection<Prisma.$ProgramPayload>
/**
 * Model YouTubeChannel
 * 
 */
export type YouTubeChannel = $Result.DefaultSelection<Prisma.$YouTubeChannelPayload>
/**
 * Model Talent
 * 
 */
export type Talent = $Result.DefaultSelection<Prisma.$TalentPayload>
/**
 * Model TalentGroup
 * 
 */
export type TalentGroup = $Result.DefaultSelection<Prisma.$TalentGroupPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Programs
 * const programs = await prisma.program.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Programs
   * const programs = await prisma.program.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.program`: Exposes CRUD operations for the **Program** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Programs
    * const programs = await prisma.program.findMany()
    * ```
    */
  get program(): Prisma.ProgramDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.youTubeChannel`: Exposes CRUD operations for the **YouTubeChannel** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more YouTubeChannels
    * const youTubeChannels = await prisma.youTubeChannel.findMany()
    * ```
    */
  get youTubeChannel(): Prisma.YouTubeChannelDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.talent`: Exposes CRUD operations for the **Talent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Talents
    * const talents = await prisma.talent.findMany()
    * ```
    */
  get talent(): Prisma.TalentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.talentGroup`: Exposes CRUD operations for the **TalentGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TalentGroups
    * const talentGroups = await prisma.talentGroup.findMany()
    * ```
    */
  get talentGroup(): Prisma.TalentGroupDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.5.0
   * Query Engine version: 173f8d54f8d52e692c7e27e72a88314ec7aeff60
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Program: 'Program',
    YouTubeChannel: 'YouTubeChannel',
    Talent: 'Talent',
    TalentGroup: 'TalentGroup'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "program" | "youTubeChannel" | "talent" | "talentGroup"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Program: {
        payload: Prisma.$ProgramPayload<ExtArgs>
        fields: Prisma.ProgramFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProgramFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProgramFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          findFirst: {
            args: Prisma.ProgramFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProgramFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          findMany: {
            args: Prisma.ProgramFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          create: {
            args: Prisma.ProgramCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          createMany: {
            args: Prisma.ProgramCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProgramCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          delete: {
            args: Prisma.ProgramDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          update: {
            args: Prisma.ProgramUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          deleteMany: {
            args: Prisma.ProgramDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProgramUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProgramUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          upsert: {
            args: Prisma.ProgramUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          aggregate: {
            args: Prisma.ProgramAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgram>
          }
          groupBy: {
            args: Prisma.ProgramGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProgramGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProgramCountArgs<ExtArgs>
            result: $Utils.Optional<ProgramCountAggregateOutputType> | number
          }
        }
      }
      YouTubeChannel: {
        payload: Prisma.$YouTubeChannelPayload<ExtArgs>
        fields: Prisma.YouTubeChannelFieldRefs
        operations: {
          findUnique: {
            args: Prisma.YouTubeChannelFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.YouTubeChannelFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          findFirst: {
            args: Prisma.YouTubeChannelFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.YouTubeChannelFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          findMany: {
            args: Prisma.YouTubeChannelFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>[]
          }
          create: {
            args: Prisma.YouTubeChannelCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          createMany: {
            args: Prisma.YouTubeChannelCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.YouTubeChannelCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>[]
          }
          delete: {
            args: Prisma.YouTubeChannelDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          update: {
            args: Prisma.YouTubeChannelUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          deleteMany: {
            args: Prisma.YouTubeChannelDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.YouTubeChannelUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.YouTubeChannelUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>[]
          }
          upsert: {
            args: Prisma.YouTubeChannelUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YouTubeChannelPayload>
          }
          aggregate: {
            args: Prisma.YouTubeChannelAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateYouTubeChannel>
          }
          groupBy: {
            args: Prisma.YouTubeChannelGroupByArgs<ExtArgs>
            result: $Utils.Optional<YouTubeChannelGroupByOutputType>[]
          }
          count: {
            args: Prisma.YouTubeChannelCountArgs<ExtArgs>
            result: $Utils.Optional<YouTubeChannelCountAggregateOutputType> | number
          }
        }
      }
      Talent: {
        payload: Prisma.$TalentPayload<ExtArgs>
        fields: Prisma.TalentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TalentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TalentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          findFirst: {
            args: Prisma.TalentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TalentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          findMany: {
            args: Prisma.TalentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>[]
          }
          create: {
            args: Prisma.TalentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          createMany: {
            args: Prisma.TalentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TalentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>[]
          }
          delete: {
            args: Prisma.TalentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          update: {
            args: Prisma.TalentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          deleteMany: {
            args: Prisma.TalentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TalentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TalentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>[]
          }
          upsert: {
            args: Prisma.TalentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentPayload>
          }
          aggregate: {
            args: Prisma.TalentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTalent>
          }
          groupBy: {
            args: Prisma.TalentGroupByArgs<ExtArgs>
            result: $Utils.Optional<TalentGroupByOutputType>[]
          }
          count: {
            args: Prisma.TalentCountArgs<ExtArgs>
            result: $Utils.Optional<TalentCountAggregateOutputType> | number
          }
        }
      }
      TalentGroup: {
        payload: Prisma.$TalentGroupPayload<ExtArgs>
        fields: Prisma.TalentGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TalentGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TalentGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          findFirst: {
            args: Prisma.TalentGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TalentGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          findMany: {
            args: Prisma.TalentGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>[]
          }
          create: {
            args: Prisma.TalentGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          createMany: {
            args: Prisma.TalentGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TalentGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>[]
          }
          delete: {
            args: Prisma.TalentGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          update: {
            args: Prisma.TalentGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          deleteMany: {
            args: Prisma.TalentGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TalentGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TalentGroupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>[]
          }
          upsert: {
            args: Prisma.TalentGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentGroupPayload>
          }
          aggregate: {
            args: Prisma.TalentGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTalentGroup>
          }
          groupBy: {
            args: Prisma.TalentGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<TalentGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.TalentGroupCountArgs<ExtArgs>
            result: $Utils.Optional<TalentGroupCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.DriverAdapter | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    program?: ProgramOmit
    youTubeChannel?: YouTubeChannelOmit
    talent?: TalentOmit
    talentGroup?: TalentGroupOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ProgramCountOutputType
   */

  export type ProgramCountOutputType = {
    colaboTalents: number
  }

  export type ProgramCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    colaboTalents?: boolean | ProgramCountOutputTypeCountColaboTalentsArgs
  }

  // Custom InputTypes
  /**
   * ProgramCountOutputType without action
   */
  export type ProgramCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramCountOutputType
     */
    select?: ProgramCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProgramCountOutputType without action
   */
  export type ProgramCountOutputTypeCountColaboTalentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentWhereInput
  }


  /**
   * Count Type TalentCountOutputType
   */

  export type TalentCountOutputType = {
    ytChannels: number
    programs: number
    colaboPrograms: number
    talentGroups: number
  }

  export type TalentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ytChannels?: boolean | TalentCountOutputTypeCountYtChannelsArgs
    programs?: boolean | TalentCountOutputTypeCountProgramsArgs
    colaboPrograms?: boolean | TalentCountOutputTypeCountColaboProgramsArgs
    talentGroups?: boolean | TalentCountOutputTypeCountTalentGroupsArgs
  }

  // Custom InputTypes
  /**
   * TalentCountOutputType without action
   */
  export type TalentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentCountOutputType
     */
    select?: TalentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TalentCountOutputType without action
   */
  export type TalentCountOutputTypeCountYtChannelsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YouTubeChannelWhereInput
  }

  /**
   * TalentCountOutputType without action
   */
  export type TalentCountOutputTypeCountProgramsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramWhereInput
  }

  /**
   * TalentCountOutputType without action
   */
  export type TalentCountOutputTypeCountColaboProgramsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramWhereInput
  }

  /**
   * TalentCountOutputType without action
   */
  export type TalentCountOutputTypeCountTalentGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentGroupWhereInput
  }


  /**
   * Count Type TalentGroupCountOutputType
   */

  export type TalentGroupCountOutputType = {
    talents: number
  }

  export type TalentGroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talents?: boolean | TalentGroupCountOutputTypeCountTalentsArgs
  }

  // Custom InputTypes
  /**
   * TalentGroupCountOutputType without action
   */
  export type TalentGroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroupCountOutputType
     */
    select?: TalentGroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TalentGroupCountOutputType without action
   */
  export type TalentGroupCountOutputTypeCountTalentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Program
   */

  export type AggregateProgram = {
    _count: ProgramCountAggregateOutputType | null
    _avg: ProgramAvgAggregateOutputType | null
    _sum: ProgramSumAggregateOutputType | null
    _min: ProgramMinAggregateOutputType | null
    _max: ProgramMaxAggregateOutputType | null
  }

  export type ProgramAvgAggregateOutputType = {
    id: number | null
    status: number | null
    concurrentViewers: number | null
    viewCount: number | null
    duration: number | null
    talentId: number | null
  }

  export type ProgramSumAggregateOutputType = {
    id: number | null
    status: number | null
    concurrentViewers: number | null
    viewCount: number | null
    duration: number | null
    talentId: number | null
  }

  export type ProgramMinAggregateOutputType = {
    id: number | null
    videoId: string | null
    title: string | null
    description: string | null
    url: string | null
    thumbnail: string | null
    status: number | null
    platform: string | null
    scheduledStartTime: Date | null
    scheduledEndTime: Date | null
    actualStartTime: Date | null
    actualEndTime: Date | null
    concurrentViewers: number | null
    viewCount: number | null
    duration: number | null
    talentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramMaxAggregateOutputType = {
    id: number | null
    videoId: string | null
    title: string | null
    description: string | null
    url: string | null
    thumbnail: string | null
    status: number | null
    platform: string | null
    scheduledStartTime: Date | null
    scheduledEndTime: Date | null
    actualStartTime: Date | null
    actualEndTime: Date | null
    concurrentViewers: number | null
    viewCount: number | null
    duration: number | null
    talentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramCountAggregateOutputType = {
    id: number
    videoId: number
    title: number
    description: number
    url: number
    thumbnail: number
    status: number
    platform: number
    scheduledStartTime: number
    scheduledEndTime: number
    actualStartTime: number
    actualEndTime: number
    concurrentViewers: number
    viewCount: number
    duration: number
    talentId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProgramAvgAggregateInputType = {
    id?: true
    status?: true
    concurrentViewers?: true
    viewCount?: true
    duration?: true
    talentId?: true
  }

  export type ProgramSumAggregateInputType = {
    id?: true
    status?: true
    concurrentViewers?: true
    viewCount?: true
    duration?: true
    talentId?: true
  }

  export type ProgramMinAggregateInputType = {
    id?: true
    videoId?: true
    title?: true
    description?: true
    url?: true
    thumbnail?: true
    status?: true
    platform?: true
    scheduledStartTime?: true
    scheduledEndTime?: true
    actualStartTime?: true
    actualEndTime?: true
    concurrentViewers?: true
    viewCount?: true
    duration?: true
    talentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramMaxAggregateInputType = {
    id?: true
    videoId?: true
    title?: true
    description?: true
    url?: true
    thumbnail?: true
    status?: true
    platform?: true
    scheduledStartTime?: true
    scheduledEndTime?: true
    actualStartTime?: true
    actualEndTime?: true
    concurrentViewers?: true
    viewCount?: true
    duration?: true
    talentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramCountAggregateInputType = {
    id?: true
    videoId?: true
    title?: true
    description?: true
    url?: true
    thumbnail?: true
    status?: true
    platform?: true
    scheduledStartTime?: true
    scheduledEndTime?: true
    actualStartTime?: true
    actualEndTime?: true
    concurrentViewers?: true
    viewCount?: true
    duration?: true
    talentId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProgramAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Program to aggregate.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Programs
    **/
    _count?: true | ProgramCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProgramAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProgramSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProgramMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProgramMaxAggregateInputType
  }

  export type GetProgramAggregateType<T extends ProgramAggregateArgs> = {
        [P in keyof T & keyof AggregateProgram]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgram[P]>
      : GetScalarType<T[P], AggregateProgram[P]>
  }




  export type ProgramGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramWhereInput
    orderBy?: ProgramOrderByWithAggregationInput | ProgramOrderByWithAggregationInput[]
    by: ProgramScalarFieldEnum[] | ProgramScalarFieldEnum
    having?: ProgramScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProgramCountAggregateInputType | true
    _avg?: ProgramAvgAggregateInputType
    _sum?: ProgramSumAggregateInputType
    _min?: ProgramMinAggregateInputType
    _max?: ProgramMaxAggregateInputType
  }

  export type ProgramGroupByOutputType = {
    id: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date
    scheduledEndTime: Date | null
    actualStartTime: Date | null
    actualEndTime: Date | null
    concurrentViewers: number | null
    viewCount: number | null
    duration: number | null
    talentId: number | null
    createdAt: Date
    updatedAt: Date
    _count: ProgramCountAggregateOutputType | null
    _avg: ProgramAvgAggregateOutputType | null
    _sum: ProgramSumAggregateOutputType | null
    _min: ProgramMinAggregateOutputType | null
    _max: ProgramMaxAggregateOutputType | null
  }

  type GetProgramGroupByPayload<T extends ProgramGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProgramGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProgramGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProgramGroupByOutputType[P]>
            : GetScalarType<T[P], ProgramGroupByOutputType[P]>
        }
      >
    >


  export type ProgramSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    videoId?: boolean
    title?: boolean
    description?: boolean
    url?: boolean
    thumbnail?: boolean
    status?: boolean
    platform?: boolean
    scheduledStartTime?: boolean
    scheduledEndTime?: boolean
    actualStartTime?: boolean
    actualEndTime?: boolean
    concurrentViewers?: boolean
    viewCount?: boolean
    duration?: boolean
    talentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | Program$talentArgs<ExtArgs>
    colaboTalents?: boolean | Program$colaboTalentsArgs<ExtArgs>
    _count?: boolean | ProgramCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    videoId?: boolean
    title?: boolean
    description?: boolean
    url?: boolean
    thumbnail?: boolean
    status?: boolean
    platform?: boolean
    scheduledStartTime?: boolean
    scheduledEndTime?: boolean
    actualStartTime?: boolean
    actualEndTime?: boolean
    concurrentViewers?: boolean
    viewCount?: boolean
    duration?: boolean
    talentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | Program$talentArgs<ExtArgs>
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    videoId?: boolean
    title?: boolean
    description?: boolean
    url?: boolean
    thumbnail?: boolean
    status?: boolean
    platform?: boolean
    scheduledStartTime?: boolean
    scheduledEndTime?: boolean
    actualStartTime?: boolean
    actualEndTime?: boolean
    concurrentViewers?: boolean
    viewCount?: boolean
    duration?: boolean
    talentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | Program$talentArgs<ExtArgs>
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectScalar = {
    id?: boolean
    videoId?: boolean
    title?: boolean
    description?: boolean
    url?: boolean
    thumbnail?: boolean
    status?: boolean
    platform?: boolean
    scheduledStartTime?: boolean
    scheduledEndTime?: boolean
    actualStartTime?: boolean
    actualEndTime?: boolean
    concurrentViewers?: boolean
    viewCount?: boolean
    duration?: boolean
    talentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProgramOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "videoId" | "title" | "description" | "url" | "thumbnail" | "status" | "platform" | "scheduledStartTime" | "scheduledEndTime" | "actualStartTime" | "actualEndTime" | "concurrentViewers" | "viewCount" | "duration" | "talentId" | "createdAt" | "updatedAt", ExtArgs["result"]["program"]>
  export type ProgramInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | Program$talentArgs<ExtArgs>
    colaboTalents?: boolean | Program$colaboTalentsArgs<ExtArgs>
    _count?: boolean | ProgramCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProgramIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | Program$talentArgs<ExtArgs>
  }
  export type ProgramIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | Program$talentArgs<ExtArgs>
  }

  export type $ProgramPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Program"
    objects: {
      talent: Prisma.$TalentPayload<ExtArgs> | null
      colaboTalents: Prisma.$TalentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      videoId: string
      title: string
      description: string
      url: string
      thumbnail: string
      status: number
      platform: string
      scheduledStartTime: Date
      scheduledEndTime: Date | null
      actualStartTime: Date | null
      actualEndTime: Date | null
      concurrentViewers: number | null
      viewCount: number | null
      duration: number | null
      talentId: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["program"]>
    composites: {}
  }

  type ProgramGetPayload<S extends boolean | null | undefined | ProgramDefaultArgs> = $Result.GetResult<Prisma.$ProgramPayload, S>

  type ProgramCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProgramFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProgramCountAggregateInputType | true
    }

  export interface ProgramDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Program'], meta: { name: 'Program' } }
    /**
     * Find zero or one Program that matches the filter.
     * @param {ProgramFindUniqueArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProgramFindUniqueArgs>(args: SelectSubset<T, ProgramFindUniqueArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Program that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProgramFindUniqueOrThrowArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProgramFindUniqueOrThrowArgs>(args: SelectSubset<T, ProgramFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Program that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindFirstArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProgramFindFirstArgs>(args?: SelectSubset<T, ProgramFindFirstArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Program that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindFirstOrThrowArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProgramFindFirstOrThrowArgs>(args?: SelectSubset<T, ProgramFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Programs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Programs
     * const programs = await prisma.program.findMany()
     * 
     * // Get first 10 Programs
     * const programs = await prisma.program.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const programWithIdOnly = await prisma.program.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProgramFindManyArgs>(args?: SelectSubset<T, ProgramFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Program.
     * @param {ProgramCreateArgs} args - Arguments to create a Program.
     * @example
     * // Create one Program
     * const Program = await prisma.program.create({
     *   data: {
     *     // ... data to create a Program
     *   }
     * })
     * 
     */
    create<T extends ProgramCreateArgs>(args: SelectSubset<T, ProgramCreateArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Programs.
     * @param {ProgramCreateManyArgs} args - Arguments to create many Programs.
     * @example
     * // Create many Programs
     * const program = await prisma.program.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProgramCreateManyArgs>(args?: SelectSubset<T, ProgramCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Programs and returns the data saved in the database.
     * @param {ProgramCreateManyAndReturnArgs} args - Arguments to create many Programs.
     * @example
     * // Create many Programs
     * const program = await prisma.program.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Programs and only return the `id`
     * const programWithIdOnly = await prisma.program.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProgramCreateManyAndReturnArgs>(args?: SelectSubset<T, ProgramCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Program.
     * @param {ProgramDeleteArgs} args - Arguments to delete one Program.
     * @example
     * // Delete one Program
     * const Program = await prisma.program.delete({
     *   where: {
     *     // ... filter to delete one Program
     *   }
     * })
     * 
     */
    delete<T extends ProgramDeleteArgs>(args: SelectSubset<T, ProgramDeleteArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Program.
     * @param {ProgramUpdateArgs} args - Arguments to update one Program.
     * @example
     * // Update one Program
     * const program = await prisma.program.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProgramUpdateArgs>(args: SelectSubset<T, ProgramUpdateArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Programs.
     * @param {ProgramDeleteManyArgs} args - Arguments to filter Programs to delete.
     * @example
     * // Delete a few Programs
     * const { count } = await prisma.program.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProgramDeleteManyArgs>(args?: SelectSubset<T, ProgramDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Programs
     * const program = await prisma.program.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProgramUpdateManyArgs>(args: SelectSubset<T, ProgramUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programs and returns the data updated in the database.
     * @param {ProgramUpdateManyAndReturnArgs} args - Arguments to update many Programs.
     * @example
     * // Update many Programs
     * const program = await prisma.program.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Programs and only return the `id`
     * const programWithIdOnly = await prisma.program.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProgramUpdateManyAndReturnArgs>(args: SelectSubset<T, ProgramUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Program.
     * @param {ProgramUpsertArgs} args - Arguments to update or create a Program.
     * @example
     * // Update or create a Program
     * const program = await prisma.program.upsert({
     *   create: {
     *     // ... data to create a Program
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Program we want to update
     *   }
     * })
     */
    upsert<T extends ProgramUpsertArgs>(args: SelectSubset<T, ProgramUpsertArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Programs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramCountArgs} args - Arguments to filter Programs to count.
     * @example
     * // Count the number of Programs
     * const count = await prisma.program.count({
     *   where: {
     *     // ... the filter for the Programs we want to count
     *   }
     * })
    **/
    count<T extends ProgramCountArgs>(
      args?: Subset<T, ProgramCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProgramCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Program.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProgramAggregateArgs>(args: Subset<T, ProgramAggregateArgs>): Prisma.PrismaPromise<GetProgramAggregateType<T>>

    /**
     * Group by Program.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProgramGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProgramGroupByArgs['orderBy'] }
        : { orderBy?: ProgramGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProgramGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgramGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Program model
   */
  readonly fields: ProgramFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Program.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProgramClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    talent<T extends Program$talentArgs<ExtArgs> = {}>(args?: Subset<T, Program$talentArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    colaboTalents<T extends Program$colaboTalentsArgs<ExtArgs> = {}>(args?: Subset<T, Program$colaboTalentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Program model
   */ 
  interface ProgramFieldRefs {
    readonly id: FieldRef<"Program", 'Int'>
    readonly videoId: FieldRef<"Program", 'String'>
    readonly title: FieldRef<"Program", 'String'>
    readonly description: FieldRef<"Program", 'String'>
    readonly url: FieldRef<"Program", 'String'>
    readonly thumbnail: FieldRef<"Program", 'String'>
    readonly status: FieldRef<"Program", 'Int'>
    readonly platform: FieldRef<"Program", 'String'>
    readonly scheduledStartTime: FieldRef<"Program", 'DateTime'>
    readonly scheduledEndTime: FieldRef<"Program", 'DateTime'>
    readonly actualStartTime: FieldRef<"Program", 'DateTime'>
    readonly actualEndTime: FieldRef<"Program", 'DateTime'>
    readonly concurrentViewers: FieldRef<"Program", 'Int'>
    readonly viewCount: FieldRef<"Program", 'Int'>
    readonly duration: FieldRef<"Program", 'Int'>
    readonly talentId: FieldRef<"Program", 'Int'>
    readonly createdAt: FieldRef<"Program", 'DateTime'>
    readonly updatedAt: FieldRef<"Program", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Program findUnique
   */
  export type ProgramFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program findUniqueOrThrow
   */
  export type ProgramFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program findFirst
   */
  export type ProgramFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Programs.
     */
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program findFirstOrThrow
   */
  export type ProgramFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Programs.
     */
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program findMany
   */
  export type ProgramFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter, which Programs to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program create
   */
  export type ProgramCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * The data needed to create a Program.
     */
    data: XOR<ProgramCreateInput, ProgramUncheckedCreateInput>
  }

  /**
   * Program createMany
   */
  export type ProgramCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Programs.
     */
    data: ProgramCreateManyInput | ProgramCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Program createManyAndReturn
   */
  export type ProgramCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data used to create many Programs.
     */
    data: ProgramCreateManyInput | ProgramCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Program update
   */
  export type ProgramUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * The data needed to update a Program.
     */
    data: XOR<ProgramUpdateInput, ProgramUncheckedUpdateInput>
    /**
     * Choose, which Program to update.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program updateMany
   */
  export type ProgramUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Programs.
     */
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyInput>
    /**
     * Filter which Programs to update
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to update.
     */
    limit?: number
  }

  /**
   * Program updateManyAndReturn
   */
  export type ProgramUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data used to update Programs.
     */
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyInput>
    /**
     * Filter which Programs to update
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Program upsert
   */
  export type ProgramUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * The filter to search for the Program to update in case it exists.
     */
    where: ProgramWhereUniqueInput
    /**
     * In case the Program found by the `where` argument doesn't exist, create a new Program with this data.
     */
    create: XOR<ProgramCreateInput, ProgramUncheckedCreateInput>
    /**
     * In case the Program was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProgramUpdateInput, ProgramUncheckedUpdateInput>
  }

  /**
   * Program delete
   */
  export type ProgramDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    /**
     * Filter which Program to delete.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program deleteMany
   */
  export type ProgramDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Programs to delete
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to delete.
     */
    limit?: number
  }

  /**
   * Program.talent
   */
  export type Program$talentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    where?: TalentWhereInput
  }

  /**
   * Program.colaboTalents
   */
  export type Program$colaboTalentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    where?: TalentWhereInput
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    cursor?: TalentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TalentScalarFieldEnum | TalentScalarFieldEnum[]
  }

  /**
   * Program without action
   */
  export type ProgramDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
  }


  /**
   * Model YouTubeChannel
   */

  export type AggregateYouTubeChannel = {
    _count: YouTubeChannelCountAggregateOutputType | null
    _avg: YouTubeChannelAvgAggregateOutputType | null
    _sum: YouTubeChannelSumAggregateOutputType | null
    _min: YouTubeChannelMinAggregateOutputType | null
    _max: YouTubeChannelMaxAggregateOutputType | null
  }

  export type YouTubeChannelAvgAggregateOutputType = {
    id: number | null
    talentId: number | null
    subscriberCount: number | null
  }

  export type YouTubeChannelSumAggregateOutputType = {
    id: number | null
    talentId: number | null
    subscriberCount: number | null
  }

  export type YouTubeChannelMinAggregateOutputType = {
    id: number | null
    channelId: string | null
    customUrl: string | null
    talentId: number | null
    title: string | null
    icon: string | null
    bannerExternalUrl: string | null
    url: string | null
    subscriberCount: number | null
    callbackUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YouTubeChannelMaxAggregateOutputType = {
    id: number | null
    channelId: string | null
    customUrl: string | null
    talentId: number | null
    title: string | null
    icon: string | null
    bannerExternalUrl: string | null
    url: string | null
    subscriberCount: number | null
    callbackUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YouTubeChannelCountAggregateOutputType = {
    id: number
    channelId: number
    customUrl: number
    talentId: number
    title: number
    icon: number
    bannerExternalUrl: number
    url: number
    subscriberCount: number
    callbackUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type YouTubeChannelAvgAggregateInputType = {
    id?: true
    talentId?: true
    subscriberCount?: true
  }

  export type YouTubeChannelSumAggregateInputType = {
    id?: true
    talentId?: true
    subscriberCount?: true
  }

  export type YouTubeChannelMinAggregateInputType = {
    id?: true
    channelId?: true
    customUrl?: true
    talentId?: true
    title?: true
    icon?: true
    bannerExternalUrl?: true
    url?: true
    subscriberCount?: true
    callbackUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YouTubeChannelMaxAggregateInputType = {
    id?: true
    channelId?: true
    customUrl?: true
    talentId?: true
    title?: true
    icon?: true
    bannerExternalUrl?: true
    url?: true
    subscriberCount?: true
    callbackUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YouTubeChannelCountAggregateInputType = {
    id?: true
    channelId?: true
    customUrl?: true
    talentId?: true
    title?: true
    icon?: true
    bannerExternalUrl?: true
    url?: true
    subscriberCount?: true
    callbackUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type YouTubeChannelAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YouTubeChannel to aggregate.
     */
    where?: YouTubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YouTubeChannels to fetch.
     */
    orderBy?: YouTubeChannelOrderByWithRelationInput | YouTubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: YouTubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YouTubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YouTubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned YouTubeChannels
    **/
    _count?: true | YouTubeChannelCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: YouTubeChannelAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: YouTubeChannelSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: YouTubeChannelMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: YouTubeChannelMaxAggregateInputType
  }

  export type GetYouTubeChannelAggregateType<T extends YouTubeChannelAggregateArgs> = {
        [P in keyof T & keyof AggregateYouTubeChannel]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateYouTubeChannel[P]>
      : GetScalarType<T[P], AggregateYouTubeChannel[P]>
  }




  export type YouTubeChannelGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YouTubeChannelWhereInput
    orderBy?: YouTubeChannelOrderByWithAggregationInput | YouTubeChannelOrderByWithAggregationInput[]
    by: YouTubeChannelScalarFieldEnum[] | YouTubeChannelScalarFieldEnum
    having?: YouTubeChannelScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: YouTubeChannelCountAggregateInputType | true
    _avg?: YouTubeChannelAvgAggregateInputType
    _sum?: YouTubeChannelSumAggregateInputType
    _min?: YouTubeChannelMinAggregateInputType
    _max?: YouTubeChannelMaxAggregateInputType
  }

  export type YouTubeChannelGroupByOutputType = {
    id: number
    channelId: string
    customUrl: string
    talentId: number | null
    title: string
    icon: string
    bannerExternalUrl: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt: Date
    updatedAt: Date
    _count: YouTubeChannelCountAggregateOutputType | null
    _avg: YouTubeChannelAvgAggregateOutputType | null
    _sum: YouTubeChannelSumAggregateOutputType | null
    _min: YouTubeChannelMinAggregateOutputType | null
    _max: YouTubeChannelMaxAggregateOutputType | null
  }

  type GetYouTubeChannelGroupByPayload<T extends YouTubeChannelGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<YouTubeChannelGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof YouTubeChannelGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], YouTubeChannelGroupByOutputType[P]>
            : GetScalarType<T[P], YouTubeChannelGroupByOutputType[P]>
        }
      >
    >


  export type YouTubeChannelSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    channelId?: boolean
    customUrl?: boolean
    talentId?: boolean
    title?: boolean
    icon?: boolean
    bannerExternalUrl?: boolean
    url?: boolean
    subscriberCount?: boolean
    callbackUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }, ExtArgs["result"]["youTubeChannel"]>

  export type YouTubeChannelSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    channelId?: boolean
    customUrl?: boolean
    talentId?: boolean
    title?: boolean
    icon?: boolean
    bannerExternalUrl?: boolean
    url?: boolean
    subscriberCount?: boolean
    callbackUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }, ExtArgs["result"]["youTubeChannel"]>

  export type YouTubeChannelSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    channelId?: boolean
    customUrl?: boolean
    talentId?: boolean
    title?: boolean
    icon?: boolean
    bannerExternalUrl?: boolean
    url?: boolean
    subscriberCount?: boolean
    callbackUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }, ExtArgs["result"]["youTubeChannel"]>

  export type YouTubeChannelSelectScalar = {
    id?: boolean
    channelId?: boolean
    customUrl?: boolean
    talentId?: boolean
    title?: boolean
    icon?: boolean
    bannerExternalUrl?: boolean
    url?: boolean
    subscriberCount?: boolean
    callbackUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type YouTubeChannelOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "channelId" | "customUrl" | "talentId" | "title" | "icon" | "bannerExternalUrl" | "url" | "subscriberCount" | "callbackUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["youTubeChannel"]>
  export type YouTubeChannelInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }
  export type YouTubeChannelIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }
  export type YouTubeChannelIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talent?: boolean | YouTubeChannel$talentArgs<ExtArgs>
  }

  export type $YouTubeChannelPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "YouTubeChannel"
    objects: {
      talent: Prisma.$TalentPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      channelId: string
      customUrl: string
      talentId: number | null
      title: string
      icon: string
      bannerExternalUrl: string | null
      url: string
      subscriberCount: number
      callbackUrl: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["youTubeChannel"]>
    composites: {}
  }

  type YouTubeChannelGetPayload<S extends boolean | null | undefined | YouTubeChannelDefaultArgs> = $Result.GetResult<Prisma.$YouTubeChannelPayload, S>

  type YouTubeChannelCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<YouTubeChannelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: YouTubeChannelCountAggregateInputType | true
    }

  export interface YouTubeChannelDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['YouTubeChannel'], meta: { name: 'YouTubeChannel' } }
    /**
     * Find zero or one YouTubeChannel that matches the filter.
     * @param {YouTubeChannelFindUniqueArgs} args - Arguments to find a YouTubeChannel
     * @example
     * // Get one YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends YouTubeChannelFindUniqueArgs>(args: SelectSubset<T, YouTubeChannelFindUniqueArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one YouTubeChannel that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {YouTubeChannelFindUniqueOrThrowArgs} args - Arguments to find a YouTubeChannel
     * @example
     * // Get one YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends YouTubeChannelFindUniqueOrThrowArgs>(args: SelectSubset<T, YouTubeChannelFindUniqueOrThrowArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YouTubeChannel that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelFindFirstArgs} args - Arguments to find a YouTubeChannel
     * @example
     * // Get one YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends YouTubeChannelFindFirstArgs>(args?: SelectSubset<T, YouTubeChannelFindFirstArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YouTubeChannel that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelFindFirstOrThrowArgs} args - Arguments to find a YouTubeChannel
     * @example
     * // Get one YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends YouTubeChannelFindFirstOrThrowArgs>(args?: SelectSubset<T, YouTubeChannelFindFirstOrThrowArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more YouTubeChannels that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all YouTubeChannels
     * const youTubeChannels = await prisma.youTubeChannel.findMany()
     * 
     * // Get first 10 YouTubeChannels
     * const youTubeChannels = await prisma.youTubeChannel.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const youTubeChannelWithIdOnly = await prisma.youTubeChannel.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends YouTubeChannelFindManyArgs>(args?: SelectSubset<T, YouTubeChannelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a YouTubeChannel.
     * @param {YouTubeChannelCreateArgs} args - Arguments to create a YouTubeChannel.
     * @example
     * // Create one YouTubeChannel
     * const YouTubeChannel = await prisma.youTubeChannel.create({
     *   data: {
     *     // ... data to create a YouTubeChannel
     *   }
     * })
     * 
     */
    create<T extends YouTubeChannelCreateArgs>(args: SelectSubset<T, YouTubeChannelCreateArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many YouTubeChannels.
     * @param {YouTubeChannelCreateManyArgs} args - Arguments to create many YouTubeChannels.
     * @example
     * // Create many YouTubeChannels
     * const youTubeChannel = await prisma.youTubeChannel.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends YouTubeChannelCreateManyArgs>(args?: SelectSubset<T, YouTubeChannelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many YouTubeChannels and returns the data saved in the database.
     * @param {YouTubeChannelCreateManyAndReturnArgs} args - Arguments to create many YouTubeChannels.
     * @example
     * // Create many YouTubeChannels
     * const youTubeChannel = await prisma.youTubeChannel.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many YouTubeChannels and only return the `id`
     * const youTubeChannelWithIdOnly = await prisma.youTubeChannel.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends YouTubeChannelCreateManyAndReturnArgs>(args?: SelectSubset<T, YouTubeChannelCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a YouTubeChannel.
     * @param {YouTubeChannelDeleteArgs} args - Arguments to delete one YouTubeChannel.
     * @example
     * // Delete one YouTubeChannel
     * const YouTubeChannel = await prisma.youTubeChannel.delete({
     *   where: {
     *     // ... filter to delete one YouTubeChannel
     *   }
     * })
     * 
     */
    delete<T extends YouTubeChannelDeleteArgs>(args: SelectSubset<T, YouTubeChannelDeleteArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one YouTubeChannel.
     * @param {YouTubeChannelUpdateArgs} args - Arguments to update one YouTubeChannel.
     * @example
     * // Update one YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends YouTubeChannelUpdateArgs>(args: SelectSubset<T, YouTubeChannelUpdateArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more YouTubeChannels.
     * @param {YouTubeChannelDeleteManyArgs} args - Arguments to filter YouTubeChannels to delete.
     * @example
     * // Delete a few YouTubeChannels
     * const { count } = await prisma.youTubeChannel.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends YouTubeChannelDeleteManyArgs>(args?: SelectSubset<T, YouTubeChannelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YouTubeChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many YouTubeChannels
     * const youTubeChannel = await prisma.youTubeChannel.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends YouTubeChannelUpdateManyArgs>(args: SelectSubset<T, YouTubeChannelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YouTubeChannels and returns the data updated in the database.
     * @param {YouTubeChannelUpdateManyAndReturnArgs} args - Arguments to update many YouTubeChannels.
     * @example
     * // Update many YouTubeChannels
     * const youTubeChannel = await prisma.youTubeChannel.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more YouTubeChannels and only return the `id`
     * const youTubeChannelWithIdOnly = await prisma.youTubeChannel.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends YouTubeChannelUpdateManyAndReturnArgs>(args: SelectSubset<T, YouTubeChannelUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one YouTubeChannel.
     * @param {YouTubeChannelUpsertArgs} args - Arguments to update or create a YouTubeChannel.
     * @example
     * // Update or create a YouTubeChannel
     * const youTubeChannel = await prisma.youTubeChannel.upsert({
     *   create: {
     *     // ... data to create a YouTubeChannel
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the YouTubeChannel we want to update
     *   }
     * })
     */
    upsert<T extends YouTubeChannelUpsertArgs>(args: SelectSubset<T, YouTubeChannelUpsertArgs<ExtArgs>>): Prisma__YouTubeChannelClient<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of YouTubeChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelCountArgs} args - Arguments to filter YouTubeChannels to count.
     * @example
     * // Count the number of YouTubeChannels
     * const count = await prisma.youTubeChannel.count({
     *   where: {
     *     // ... the filter for the YouTubeChannels we want to count
     *   }
     * })
    **/
    count<T extends YouTubeChannelCountArgs>(
      args?: Subset<T, YouTubeChannelCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], YouTubeChannelCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a YouTubeChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends YouTubeChannelAggregateArgs>(args: Subset<T, YouTubeChannelAggregateArgs>): Prisma.PrismaPromise<GetYouTubeChannelAggregateType<T>>

    /**
     * Group by YouTubeChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YouTubeChannelGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends YouTubeChannelGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: YouTubeChannelGroupByArgs['orderBy'] }
        : { orderBy?: YouTubeChannelGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, YouTubeChannelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetYouTubeChannelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the YouTubeChannel model
   */
  readonly fields: YouTubeChannelFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for YouTubeChannel.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__YouTubeChannelClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    talent<T extends YouTubeChannel$talentArgs<ExtArgs> = {}>(args?: Subset<T, YouTubeChannel$talentArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the YouTubeChannel model
   */ 
  interface YouTubeChannelFieldRefs {
    readonly id: FieldRef<"YouTubeChannel", 'Int'>
    readonly channelId: FieldRef<"YouTubeChannel", 'String'>
    readonly customUrl: FieldRef<"YouTubeChannel", 'String'>
    readonly talentId: FieldRef<"YouTubeChannel", 'Int'>
    readonly title: FieldRef<"YouTubeChannel", 'String'>
    readonly icon: FieldRef<"YouTubeChannel", 'String'>
    readonly bannerExternalUrl: FieldRef<"YouTubeChannel", 'String'>
    readonly url: FieldRef<"YouTubeChannel", 'String'>
    readonly subscriberCount: FieldRef<"YouTubeChannel", 'Int'>
    readonly callbackUrl: FieldRef<"YouTubeChannel", 'String'>
    readonly createdAt: FieldRef<"YouTubeChannel", 'DateTime'>
    readonly updatedAt: FieldRef<"YouTubeChannel", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * YouTubeChannel findUnique
   */
  export type YouTubeChannelFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YouTubeChannel to fetch.
     */
    where: YouTubeChannelWhereUniqueInput
  }

  /**
   * YouTubeChannel findUniqueOrThrow
   */
  export type YouTubeChannelFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YouTubeChannel to fetch.
     */
    where: YouTubeChannelWhereUniqueInput
  }

  /**
   * YouTubeChannel findFirst
   */
  export type YouTubeChannelFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YouTubeChannel to fetch.
     */
    where?: YouTubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YouTubeChannels to fetch.
     */
    orderBy?: YouTubeChannelOrderByWithRelationInput | YouTubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YouTubeChannels.
     */
    cursor?: YouTubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YouTubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YouTubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YouTubeChannels.
     */
    distinct?: YouTubeChannelScalarFieldEnum | YouTubeChannelScalarFieldEnum[]
  }

  /**
   * YouTubeChannel findFirstOrThrow
   */
  export type YouTubeChannelFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YouTubeChannel to fetch.
     */
    where?: YouTubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YouTubeChannels to fetch.
     */
    orderBy?: YouTubeChannelOrderByWithRelationInput | YouTubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YouTubeChannels.
     */
    cursor?: YouTubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YouTubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YouTubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YouTubeChannels.
     */
    distinct?: YouTubeChannelScalarFieldEnum | YouTubeChannelScalarFieldEnum[]
  }

  /**
   * YouTubeChannel findMany
   */
  export type YouTubeChannelFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YouTubeChannels to fetch.
     */
    where?: YouTubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YouTubeChannels to fetch.
     */
    orderBy?: YouTubeChannelOrderByWithRelationInput | YouTubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing YouTubeChannels.
     */
    cursor?: YouTubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YouTubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YouTubeChannels.
     */
    skip?: number
    distinct?: YouTubeChannelScalarFieldEnum | YouTubeChannelScalarFieldEnum[]
  }

  /**
   * YouTubeChannel create
   */
  export type YouTubeChannelCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * The data needed to create a YouTubeChannel.
     */
    data: XOR<YouTubeChannelCreateInput, YouTubeChannelUncheckedCreateInput>
  }

  /**
   * YouTubeChannel createMany
   */
  export type YouTubeChannelCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many YouTubeChannels.
     */
    data: YouTubeChannelCreateManyInput | YouTubeChannelCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * YouTubeChannel createManyAndReturn
   */
  export type YouTubeChannelCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * The data used to create many YouTubeChannels.
     */
    data: YouTubeChannelCreateManyInput | YouTubeChannelCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * YouTubeChannel update
   */
  export type YouTubeChannelUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * The data needed to update a YouTubeChannel.
     */
    data: XOR<YouTubeChannelUpdateInput, YouTubeChannelUncheckedUpdateInput>
    /**
     * Choose, which YouTubeChannel to update.
     */
    where: YouTubeChannelWhereUniqueInput
  }

  /**
   * YouTubeChannel updateMany
   */
  export type YouTubeChannelUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update YouTubeChannels.
     */
    data: XOR<YouTubeChannelUpdateManyMutationInput, YouTubeChannelUncheckedUpdateManyInput>
    /**
     * Filter which YouTubeChannels to update
     */
    where?: YouTubeChannelWhereInput
    /**
     * Limit how many YouTubeChannels to update.
     */
    limit?: number
  }

  /**
   * YouTubeChannel updateManyAndReturn
   */
  export type YouTubeChannelUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * The data used to update YouTubeChannels.
     */
    data: XOR<YouTubeChannelUpdateManyMutationInput, YouTubeChannelUncheckedUpdateManyInput>
    /**
     * Filter which YouTubeChannels to update
     */
    where?: YouTubeChannelWhereInput
    /**
     * Limit how many YouTubeChannels to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * YouTubeChannel upsert
   */
  export type YouTubeChannelUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * The filter to search for the YouTubeChannel to update in case it exists.
     */
    where: YouTubeChannelWhereUniqueInput
    /**
     * In case the YouTubeChannel found by the `where` argument doesn't exist, create a new YouTubeChannel with this data.
     */
    create: XOR<YouTubeChannelCreateInput, YouTubeChannelUncheckedCreateInput>
    /**
     * In case the YouTubeChannel was found with the provided `where` argument, update it with this data.
     */
    update: XOR<YouTubeChannelUpdateInput, YouTubeChannelUncheckedUpdateInput>
  }

  /**
   * YouTubeChannel delete
   */
  export type YouTubeChannelDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    /**
     * Filter which YouTubeChannel to delete.
     */
    where: YouTubeChannelWhereUniqueInput
  }

  /**
   * YouTubeChannel deleteMany
   */
  export type YouTubeChannelDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YouTubeChannels to delete
     */
    where?: YouTubeChannelWhereInput
    /**
     * Limit how many YouTubeChannels to delete.
     */
    limit?: number
  }

  /**
   * YouTubeChannel.talent
   */
  export type YouTubeChannel$talentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    where?: TalentWhereInput
  }

  /**
   * YouTubeChannel without action
   */
  export type YouTubeChannelDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
  }


  /**
   * Model Talent
   */

  export type AggregateTalent = {
    _count: TalentCountAggregateOutputType | null
    _avg: TalentAvgAggregateOutputType | null
    _sum: TalentSumAggregateOutputType | null
    _min: TalentMinAggregateOutputType | null
    _max: TalentMaxAggregateOutputType | null
  }

  export type TalentAvgAggregateOutputType = {
    id: number | null
    youtubeSubscribers: number | null
  }

  export type TalentSumAggregateOutputType = {
    id: number | null
    youtubeSubscribers: number | null
  }

  export type TalentMinAggregateOutputType = {
    id: number | null
    nameJp: string | null
    nameEn: string | null
    birthday: Date | null
    debut: Date | null
    icon: string | null
    youtubeSubscribers: number | null
    isGraduated: boolean | null
    isGroup: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TalentMaxAggregateOutputType = {
    id: number | null
    nameJp: string | null
    nameEn: string | null
    birthday: Date | null
    debut: Date | null
    icon: string | null
    youtubeSubscribers: number | null
    isGraduated: boolean | null
    isGroup: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TalentCountAggregateOutputType = {
    id: number
    nameJp: number
    nameEn: number
    birthday: number
    debut: number
    icon: number
    youtubeSubscribers: number
    isGraduated: number
    isGroup: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TalentAvgAggregateInputType = {
    id?: true
    youtubeSubscribers?: true
  }

  export type TalentSumAggregateInputType = {
    id?: true
    youtubeSubscribers?: true
  }

  export type TalentMinAggregateInputType = {
    id?: true
    nameJp?: true
    nameEn?: true
    birthday?: true
    debut?: true
    icon?: true
    youtubeSubscribers?: true
    isGraduated?: true
    isGroup?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TalentMaxAggregateInputType = {
    id?: true
    nameJp?: true
    nameEn?: true
    birthday?: true
    debut?: true
    icon?: true
    youtubeSubscribers?: true
    isGraduated?: true
    isGroup?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TalentCountAggregateInputType = {
    id?: true
    nameJp?: true
    nameEn?: true
    birthday?: true
    debut?: true
    icon?: true
    youtubeSubscribers?: true
    isGraduated?: true
    isGroup?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TalentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Talent to aggregate.
     */
    where?: TalentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talents to fetch.
     */
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TalentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Talents
    **/
    _count?: true | TalentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TalentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TalentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TalentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TalentMaxAggregateInputType
  }

  export type GetTalentAggregateType<T extends TalentAggregateArgs> = {
        [P in keyof T & keyof AggregateTalent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTalent[P]>
      : GetScalarType<T[P], AggregateTalent[P]>
  }




  export type TalentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentWhereInput
    orderBy?: TalentOrderByWithAggregationInput | TalentOrderByWithAggregationInput[]
    by: TalentScalarFieldEnum[] | TalentScalarFieldEnum
    having?: TalentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TalentCountAggregateInputType | true
    _avg?: TalentAvgAggregateInputType
    _sum?: TalentSumAggregateInputType
    _min?: TalentMinAggregateInputType
    _max?: TalentMaxAggregateInputType
  }

  export type TalentGroupByOutputType = {
    id: number
    nameJp: string
    nameEn: string
    birthday: Date
    debut: Date
    icon: string
    youtubeSubscribers: number
    isGraduated: boolean
    isGroup: boolean
    createdAt: Date
    updatedAt: Date
    _count: TalentCountAggregateOutputType | null
    _avg: TalentAvgAggregateOutputType | null
    _sum: TalentSumAggregateOutputType | null
    _min: TalentMinAggregateOutputType | null
    _max: TalentMaxAggregateOutputType | null
  }

  type GetTalentGroupByPayload<T extends TalentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TalentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TalentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TalentGroupByOutputType[P]>
            : GetScalarType<T[P], TalentGroupByOutputType[P]>
        }
      >
    >


  export type TalentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nameJp?: boolean
    nameEn?: boolean
    birthday?: boolean
    debut?: boolean
    icon?: boolean
    youtubeSubscribers?: boolean
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ytChannels?: boolean | Talent$ytChannelsArgs<ExtArgs>
    programs?: boolean | Talent$programsArgs<ExtArgs>
    colaboPrograms?: boolean | Talent$colaboProgramsArgs<ExtArgs>
    talentGroups?: boolean | Talent$talentGroupsArgs<ExtArgs>
    _count?: boolean | TalentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["talent"]>

  export type TalentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nameJp?: boolean
    nameEn?: boolean
    birthday?: boolean
    debut?: boolean
    icon?: boolean
    youtubeSubscribers?: boolean
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["talent"]>

  export type TalentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nameJp?: boolean
    nameEn?: boolean
    birthday?: boolean
    debut?: boolean
    icon?: boolean
    youtubeSubscribers?: boolean
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["talent"]>

  export type TalentSelectScalar = {
    id?: boolean
    nameJp?: boolean
    nameEn?: boolean
    birthday?: boolean
    debut?: boolean
    icon?: boolean
    youtubeSubscribers?: boolean
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TalentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nameJp" | "nameEn" | "birthday" | "debut" | "icon" | "youtubeSubscribers" | "isGraduated" | "isGroup" | "createdAt" | "updatedAt", ExtArgs["result"]["talent"]>
  export type TalentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ytChannels?: boolean | Talent$ytChannelsArgs<ExtArgs>
    programs?: boolean | Talent$programsArgs<ExtArgs>
    colaboPrograms?: boolean | Talent$colaboProgramsArgs<ExtArgs>
    talentGroups?: boolean | Talent$talentGroupsArgs<ExtArgs>
    _count?: boolean | TalentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TalentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TalentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TalentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Talent"
    objects: {
      ytChannels: Prisma.$YouTubeChannelPayload<ExtArgs>[]
      programs: Prisma.$ProgramPayload<ExtArgs>[]
      colaboPrograms: Prisma.$ProgramPayload<ExtArgs>[]
      talentGroups: Prisma.$TalentGroupPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nameJp: string
      nameEn: string
      birthday: Date
      debut: Date
      icon: string
      youtubeSubscribers: number
      isGraduated: boolean
      isGroup: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["talent"]>
    composites: {}
  }

  type TalentGetPayload<S extends boolean | null | undefined | TalentDefaultArgs> = $Result.GetResult<Prisma.$TalentPayload, S>

  type TalentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TalentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TalentCountAggregateInputType | true
    }

  export interface TalentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Talent'], meta: { name: 'Talent' } }
    /**
     * Find zero or one Talent that matches the filter.
     * @param {TalentFindUniqueArgs} args - Arguments to find a Talent
     * @example
     * // Get one Talent
     * const talent = await prisma.talent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TalentFindUniqueArgs>(args: SelectSubset<T, TalentFindUniqueArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Talent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TalentFindUniqueOrThrowArgs} args - Arguments to find a Talent
     * @example
     * // Get one Talent
     * const talent = await prisma.talent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TalentFindUniqueOrThrowArgs>(args: SelectSubset<T, TalentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Talent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentFindFirstArgs} args - Arguments to find a Talent
     * @example
     * // Get one Talent
     * const talent = await prisma.talent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TalentFindFirstArgs>(args?: SelectSubset<T, TalentFindFirstArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Talent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentFindFirstOrThrowArgs} args - Arguments to find a Talent
     * @example
     * // Get one Talent
     * const talent = await prisma.talent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TalentFindFirstOrThrowArgs>(args?: SelectSubset<T, TalentFindFirstOrThrowArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Talents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Talents
     * const talents = await prisma.talent.findMany()
     * 
     * // Get first 10 Talents
     * const talents = await prisma.talent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const talentWithIdOnly = await prisma.talent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TalentFindManyArgs>(args?: SelectSubset<T, TalentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Talent.
     * @param {TalentCreateArgs} args - Arguments to create a Talent.
     * @example
     * // Create one Talent
     * const Talent = await prisma.talent.create({
     *   data: {
     *     // ... data to create a Talent
     *   }
     * })
     * 
     */
    create<T extends TalentCreateArgs>(args: SelectSubset<T, TalentCreateArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Talents.
     * @param {TalentCreateManyArgs} args - Arguments to create many Talents.
     * @example
     * // Create many Talents
     * const talent = await prisma.talent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TalentCreateManyArgs>(args?: SelectSubset<T, TalentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Talents and returns the data saved in the database.
     * @param {TalentCreateManyAndReturnArgs} args - Arguments to create many Talents.
     * @example
     * // Create many Talents
     * const talent = await prisma.talent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Talents and only return the `id`
     * const talentWithIdOnly = await prisma.talent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TalentCreateManyAndReturnArgs>(args?: SelectSubset<T, TalentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Talent.
     * @param {TalentDeleteArgs} args - Arguments to delete one Talent.
     * @example
     * // Delete one Talent
     * const Talent = await prisma.talent.delete({
     *   where: {
     *     // ... filter to delete one Talent
     *   }
     * })
     * 
     */
    delete<T extends TalentDeleteArgs>(args: SelectSubset<T, TalentDeleteArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Talent.
     * @param {TalentUpdateArgs} args - Arguments to update one Talent.
     * @example
     * // Update one Talent
     * const talent = await prisma.talent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TalentUpdateArgs>(args: SelectSubset<T, TalentUpdateArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Talents.
     * @param {TalentDeleteManyArgs} args - Arguments to filter Talents to delete.
     * @example
     * // Delete a few Talents
     * const { count } = await prisma.talent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TalentDeleteManyArgs>(args?: SelectSubset<T, TalentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Talents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Talents
     * const talent = await prisma.talent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TalentUpdateManyArgs>(args: SelectSubset<T, TalentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Talents and returns the data updated in the database.
     * @param {TalentUpdateManyAndReturnArgs} args - Arguments to update many Talents.
     * @example
     * // Update many Talents
     * const talent = await prisma.talent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Talents and only return the `id`
     * const talentWithIdOnly = await prisma.talent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TalentUpdateManyAndReturnArgs>(args: SelectSubset<T, TalentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Talent.
     * @param {TalentUpsertArgs} args - Arguments to update or create a Talent.
     * @example
     * // Update or create a Talent
     * const talent = await prisma.talent.upsert({
     *   create: {
     *     // ... data to create a Talent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Talent we want to update
     *   }
     * })
     */
    upsert<T extends TalentUpsertArgs>(args: SelectSubset<T, TalentUpsertArgs<ExtArgs>>): Prisma__TalentClient<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Talents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentCountArgs} args - Arguments to filter Talents to count.
     * @example
     * // Count the number of Talents
     * const count = await prisma.talent.count({
     *   where: {
     *     // ... the filter for the Talents we want to count
     *   }
     * })
    **/
    count<T extends TalentCountArgs>(
      args?: Subset<T, TalentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TalentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Talent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TalentAggregateArgs>(args: Subset<T, TalentAggregateArgs>): Prisma.PrismaPromise<GetTalentAggregateType<T>>

    /**
     * Group by Talent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TalentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TalentGroupByArgs['orderBy'] }
        : { orderBy?: TalentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TalentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTalentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Talent model
   */
  readonly fields: TalentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Talent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TalentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ytChannels<T extends Talent$ytChannelsArgs<ExtArgs> = {}>(args?: Subset<T, Talent$ytChannelsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YouTubeChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    programs<T extends Talent$programsArgs<ExtArgs> = {}>(args?: Subset<T, Talent$programsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    colaboPrograms<T extends Talent$colaboProgramsArgs<ExtArgs> = {}>(args?: Subset<T, Talent$colaboProgramsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    talentGroups<T extends Talent$talentGroupsArgs<ExtArgs> = {}>(args?: Subset<T, Talent$talentGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Talent model
   */ 
  interface TalentFieldRefs {
    readonly id: FieldRef<"Talent", 'Int'>
    readonly nameJp: FieldRef<"Talent", 'String'>
    readonly nameEn: FieldRef<"Talent", 'String'>
    readonly birthday: FieldRef<"Talent", 'DateTime'>
    readonly debut: FieldRef<"Talent", 'DateTime'>
    readonly icon: FieldRef<"Talent", 'String'>
    readonly youtubeSubscribers: FieldRef<"Talent", 'Int'>
    readonly isGraduated: FieldRef<"Talent", 'Boolean'>
    readonly isGroup: FieldRef<"Talent", 'Boolean'>
    readonly createdAt: FieldRef<"Talent", 'DateTime'>
    readonly updatedAt: FieldRef<"Talent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Talent findUnique
   */
  export type TalentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter, which Talent to fetch.
     */
    where: TalentWhereUniqueInput
  }

  /**
   * Talent findUniqueOrThrow
   */
  export type TalentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter, which Talent to fetch.
     */
    where: TalentWhereUniqueInput
  }

  /**
   * Talent findFirst
   */
  export type TalentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter, which Talent to fetch.
     */
    where?: TalentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talents to fetch.
     */
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Talents.
     */
    cursor?: TalentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Talents.
     */
    distinct?: TalentScalarFieldEnum | TalentScalarFieldEnum[]
  }

  /**
   * Talent findFirstOrThrow
   */
  export type TalentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter, which Talent to fetch.
     */
    where?: TalentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talents to fetch.
     */
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Talents.
     */
    cursor?: TalentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Talents.
     */
    distinct?: TalentScalarFieldEnum | TalentScalarFieldEnum[]
  }

  /**
   * Talent findMany
   */
  export type TalentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter, which Talents to fetch.
     */
    where?: TalentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talents to fetch.
     */
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Talents.
     */
    cursor?: TalentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talents.
     */
    skip?: number
    distinct?: TalentScalarFieldEnum | TalentScalarFieldEnum[]
  }

  /**
   * Talent create
   */
  export type TalentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * The data needed to create a Talent.
     */
    data: XOR<TalentCreateInput, TalentUncheckedCreateInput>
  }

  /**
   * Talent createMany
   */
  export type TalentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Talents.
     */
    data: TalentCreateManyInput | TalentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Talent createManyAndReturn
   */
  export type TalentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * The data used to create many Talents.
     */
    data: TalentCreateManyInput | TalentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Talent update
   */
  export type TalentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * The data needed to update a Talent.
     */
    data: XOR<TalentUpdateInput, TalentUncheckedUpdateInput>
    /**
     * Choose, which Talent to update.
     */
    where: TalentWhereUniqueInput
  }

  /**
   * Talent updateMany
   */
  export type TalentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Talents.
     */
    data: XOR<TalentUpdateManyMutationInput, TalentUncheckedUpdateManyInput>
    /**
     * Filter which Talents to update
     */
    where?: TalentWhereInput
    /**
     * Limit how many Talents to update.
     */
    limit?: number
  }

  /**
   * Talent updateManyAndReturn
   */
  export type TalentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * The data used to update Talents.
     */
    data: XOR<TalentUpdateManyMutationInput, TalentUncheckedUpdateManyInput>
    /**
     * Filter which Talents to update
     */
    where?: TalentWhereInput
    /**
     * Limit how many Talents to update.
     */
    limit?: number
  }

  /**
   * Talent upsert
   */
  export type TalentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * The filter to search for the Talent to update in case it exists.
     */
    where: TalentWhereUniqueInput
    /**
     * In case the Talent found by the `where` argument doesn't exist, create a new Talent with this data.
     */
    create: XOR<TalentCreateInput, TalentUncheckedCreateInput>
    /**
     * In case the Talent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TalentUpdateInput, TalentUncheckedUpdateInput>
  }

  /**
   * Talent delete
   */
  export type TalentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    /**
     * Filter which Talent to delete.
     */
    where: TalentWhereUniqueInput
  }

  /**
   * Talent deleteMany
   */
  export type TalentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Talents to delete
     */
    where?: TalentWhereInput
    /**
     * Limit how many Talents to delete.
     */
    limit?: number
  }

  /**
   * Talent.ytChannels
   */
  export type Talent$ytChannelsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YouTubeChannel
     */
    select?: YouTubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YouTubeChannel
     */
    omit?: YouTubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YouTubeChannelInclude<ExtArgs> | null
    where?: YouTubeChannelWhereInput
    orderBy?: YouTubeChannelOrderByWithRelationInput | YouTubeChannelOrderByWithRelationInput[]
    cursor?: YouTubeChannelWhereUniqueInput
    take?: number
    skip?: number
    distinct?: YouTubeChannelScalarFieldEnum | YouTubeChannelScalarFieldEnum[]
  }

  /**
   * Talent.programs
   */
  export type Talent$programsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    where?: ProgramWhereInput
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    cursor?: ProgramWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Talent.colaboPrograms
   */
  export type Talent$colaboProgramsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramInclude<ExtArgs> | null
    where?: ProgramWhereInput
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    cursor?: ProgramWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Talent.talentGroups
   */
  export type Talent$talentGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    where?: TalentGroupWhereInput
    orderBy?: TalentGroupOrderByWithRelationInput | TalentGroupOrderByWithRelationInput[]
    cursor?: TalentGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TalentGroupScalarFieldEnum | TalentGroupScalarFieldEnum[]
  }

  /**
   * Talent without action
   */
  export type TalentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
  }


  /**
   * Model TalentGroup
   */

  export type AggregateTalentGroup = {
    _count: TalentGroupCountAggregateOutputType | null
    _avg: TalentGroupAvgAggregateOutputType | null
    _sum: TalentGroupSumAggregateOutputType | null
    _min: TalentGroupMinAggregateOutputType | null
    _max: TalentGroupMaxAggregateOutputType | null
  }

  export type TalentGroupAvgAggregateOutputType = {
    id: number | null
  }

  export type TalentGroupSumAggregateOutputType = {
    id: number | null
  }

  export type TalentGroupMinAggregateOutputType = {
    id: number | null
    name: string | null
    icon: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TalentGroupMaxAggregateOutputType = {
    id: number | null
    name: string | null
    icon: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TalentGroupCountAggregateOutputType = {
    id: number
    name: number
    icon: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TalentGroupAvgAggregateInputType = {
    id?: true
  }

  export type TalentGroupSumAggregateInputType = {
    id?: true
  }

  export type TalentGroupMinAggregateInputType = {
    id?: true
    name?: true
    icon?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TalentGroupMaxAggregateInputType = {
    id?: true
    name?: true
    icon?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TalentGroupCountAggregateInputType = {
    id?: true
    name?: true
    icon?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TalentGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TalentGroup to aggregate.
     */
    where?: TalentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TalentGroups to fetch.
     */
    orderBy?: TalentGroupOrderByWithRelationInput | TalentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TalentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TalentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TalentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TalentGroups
    **/
    _count?: true | TalentGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TalentGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TalentGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TalentGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TalentGroupMaxAggregateInputType
  }

  export type GetTalentGroupAggregateType<T extends TalentGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateTalentGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTalentGroup[P]>
      : GetScalarType<T[P], AggregateTalentGroup[P]>
  }




  export type TalentGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentGroupWhereInput
    orderBy?: TalentGroupOrderByWithAggregationInput | TalentGroupOrderByWithAggregationInput[]
    by: TalentGroupScalarFieldEnum[] | TalentGroupScalarFieldEnum
    having?: TalentGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TalentGroupCountAggregateInputType | true
    _avg?: TalentGroupAvgAggregateInputType
    _sum?: TalentGroupSumAggregateInputType
    _min?: TalentGroupMinAggregateInputType
    _max?: TalentGroupMaxAggregateInputType
  }

  export type TalentGroupGroupByOutputType = {
    id: number
    name: string
    icon: string
    createdAt: Date
    updatedAt: Date
    _count: TalentGroupCountAggregateOutputType | null
    _avg: TalentGroupAvgAggregateOutputType | null
    _sum: TalentGroupSumAggregateOutputType | null
    _min: TalentGroupMinAggregateOutputType | null
    _max: TalentGroupMaxAggregateOutputType | null
  }

  type GetTalentGroupGroupByPayload<T extends TalentGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TalentGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TalentGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TalentGroupGroupByOutputType[P]>
            : GetScalarType<T[P], TalentGroupGroupByOutputType[P]>
        }
      >
    >


  export type TalentGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    icon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    talents?: boolean | TalentGroup$talentsArgs<ExtArgs>
    _count?: boolean | TalentGroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["talentGroup"]>

  export type TalentGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    icon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["talentGroup"]>

  export type TalentGroupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    icon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["talentGroup"]>

  export type TalentGroupSelectScalar = {
    id?: boolean
    name?: boolean
    icon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TalentGroupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "icon" | "createdAt" | "updatedAt", ExtArgs["result"]["talentGroup"]>
  export type TalentGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    talents?: boolean | TalentGroup$talentsArgs<ExtArgs>
    _count?: boolean | TalentGroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TalentGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TalentGroupIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TalentGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TalentGroup"
    objects: {
      talents: Prisma.$TalentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      icon: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["talentGroup"]>
    composites: {}
  }

  type TalentGroupGetPayload<S extends boolean | null | undefined | TalentGroupDefaultArgs> = $Result.GetResult<Prisma.$TalentGroupPayload, S>

  type TalentGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TalentGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TalentGroupCountAggregateInputType | true
    }

  export interface TalentGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TalentGroup'], meta: { name: 'TalentGroup' } }
    /**
     * Find zero or one TalentGroup that matches the filter.
     * @param {TalentGroupFindUniqueArgs} args - Arguments to find a TalentGroup
     * @example
     * // Get one TalentGroup
     * const talentGroup = await prisma.talentGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TalentGroupFindUniqueArgs>(args: SelectSubset<T, TalentGroupFindUniqueArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TalentGroup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TalentGroupFindUniqueOrThrowArgs} args - Arguments to find a TalentGroup
     * @example
     * // Get one TalentGroup
     * const talentGroup = await prisma.talentGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TalentGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, TalentGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TalentGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupFindFirstArgs} args - Arguments to find a TalentGroup
     * @example
     * // Get one TalentGroup
     * const talentGroup = await prisma.talentGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TalentGroupFindFirstArgs>(args?: SelectSubset<T, TalentGroupFindFirstArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TalentGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupFindFirstOrThrowArgs} args - Arguments to find a TalentGroup
     * @example
     * // Get one TalentGroup
     * const talentGroup = await prisma.talentGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TalentGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, TalentGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TalentGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TalentGroups
     * const talentGroups = await prisma.talentGroup.findMany()
     * 
     * // Get first 10 TalentGroups
     * const talentGroups = await prisma.talentGroup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const talentGroupWithIdOnly = await prisma.talentGroup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TalentGroupFindManyArgs>(args?: SelectSubset<T, TalentGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TalentGroup.
     * @param {TalentGroupCreateArgs} args - Arguments to create a TalentGroup.
     * @example
     * // Create one TalentGroup
     * const TalentGroup = await prisma.talentGroup.create({
     *   data: {
     *     // ... data to create a TalentGroup
     *   }
     * })
     * 
     */
    create<T extends TalentGroupCreateArgs>(args: SelectSubset<T, TalentGroupCreateArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TalentGroups.
     * @param {TalentGroupCreateManyArgs} args - Arguments to create many TalentGroups.
     * @example
     * // Create many TalentGroups
     * const talentGroup = await prisma.talentGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TalentGroupCreateManyArgs>(args?: SelectSubset<T, TalentGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TalentGroups and returns the data saved in the database.
     * @param {TalentGroupCreateManyAndReturnArgs} args - Arguments to create many TalentGroups.
     * @example
     * // Create many TalentGroups
     * const talentGroup = await prisma.talentGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TalentGroups and only return the `id`
     * const talentGroupWithIdOnly = await prisma.talentGroup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TalentGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, TalentGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TalentGroup.
     * @param {TalentGroupDeleteArgs} args - Arguments to delete one TalentGroup.
     * @example
     * // Delete one TalentGroup
     * const TalentGroup = await prisma.talentGroup.delete({
     *   where: {
     *     // ... filter to delete one TalentGroup
     *   }
     * })
     * 
     */
    delete<T extends TalentGroupDeleteArgs>(args: SelectSubset<T, TalentGroupDeleteArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TalentGroup.
     * @param {TalentGroupUpdateArgs} args - Arguments to update one TalentGroup.
     * @example
     * // Update one TalentGroup
     * const talentGroup = await prisma.talentGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TalentGroupUpdateArgs>(args: SelectSubset<T, TalentGroupUpdateArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TalentGroups.
     * @param {TalentGroupDeleteManyArgs} args - Arguments to filter TalentGroups to delete.
     * @example
     * // Delete a few TalentGroups
     * const { count } = await prisma.talentGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TalentGroupDeleteManyArgs>(args?: SelectSubset<T, TalentGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TalentGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TalentGroups
     * const talentGroup = await prisma.talentGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TalentGroupUpdateManyArgs>(args: SelectSubset<T, TalentGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TalentGroups and returns the data updated in the database.
     * @param {TalentGroupUpdateManyAndReturnArgs} args - Arguments to update many TalentGroups.
     * @example
     * // Update many TalentGroups
     * const talentGroup = await prisma.talentGroup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TalentGroups and only return the `id`
     * const talentGroupWithIdOnly = await prisma.talentGroup.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TalentGroupUpdateManyAndReturnArgs>(args: SelectSubset<T, TalentGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TalentGroup.
     * @param {TalentGroupUpsertArgs} args - Arguments to update or create a TalentGroup.
     * @example
     * // Update or create a TalentGroup
     * const talentGroup = await prisma.talentGroup.upsert({
     *   create: {
     *     // ... data to create a TalentGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TalentGroup we want to update
     *   }
     * })
     */
    upsert<T extends TalentGroupUpsertArgs>(args: SelectSubset<T, TalentGroupUpsertArgs<ExtArgs>>): Prisma__TalentGroupClient<$Result.GetResult<Prisma.$TalentGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TalentGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupCountArgs} args - Arguments to filter TalentGroups to count.
     * @example
     * // Count the number of TalentGroups
     * const count = await prisma.talentGroup.count({
     *   where: {
     *     // ... the filter for the TalentGroups we want to count
     *   }
     * })
    **/
    count<T extends TalentGroupCountArgs>(
      args?: Subset<T, TalentGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TalentGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TalentGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TalentGroupAggregateArgs>(args: Subset<T, TalentGroupAggregateArgs>): Prisma.PrismaPromise<GetTalentGroupAggregateType<T>>

    /**
     * Group by TalentGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentGroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TalentGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TalentGroupGroupByArgs['orderBy'] }
        : { orderBy?: TalentGroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TalentGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTalentGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TalentGroup model
   */
  readonly fields: TalentGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TalentGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TalentGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    talents<T extends TalentGroup$talentsArgs<ExtArgs> = {}>(args?: Subset<T, TalentGroup$talentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TalentGroup model
   */ 
  interface TalentGroupFieldRefs {
    readonly id: FieldRef<"TalentGroup", 'Int'>
    readonly name: FieldRef<"TalentGroup", 'String'>
    readonly icon: FieldRef<"TalentGroup", 'String'>
    readonly createdAt: FieldRef<"TalentGroup", 'DateTime'>
    readonly updatedAt: FieldRef<"TalentGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TalentGroup findUnique
   */
  export type TalentGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter, which TalentGroup to fetch.
     */
    where: TalentGroupWhereUniqueInput
  }

  /**
   * TalentGroup findUniqueOrThrow
   */
  export type TalentGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter, which TalentGroup to fetch.
     */
    where: TalentGroupWhereUniqueInput
  }

  /**
   * TalentGroup findFirst
   */
  export type TalentGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter, which TalentGroup to fetch.
     */
    where?: TalentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TalentGroups to fetch.
     */
    orderBy?: TalentGroupOrderByWithRelationInput | TalentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TalentGroups.
     */
    cursor?: TalentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TalentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TalentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TalentGroups.
     */
    distinct?: TalentGroupScalarFieldEnum | TalentGroupScalarFieldEnum[]
  }

  /**
   * TalentGroup findFirstOrThrow
   */
  export type TalentGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter, which TalentGroup to fetch.
     */
    where?: TalentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TalentGroups to fetch.
     */
    orderBy?: TalentGroupOrderByWithRelationInput | TalentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TalentGroups.
     */
    cursor?: TalentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TalentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TalentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TalentGroups.
     */
    distinct?: TalentGroupScalarFieldEnum | TalentGroupScalarFieldEnum[]
  }

  /**
   * TalentGroup findMany
   */
  export type TalentGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter, which TalentGroups to fetch.
     */
    where?: TalentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TalentGroups to fetch.
     */
    orderBy?: TalentGroupOrderByWithRelationInput | TalentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TalentGroups.
     */
    cursor?: TalentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TalentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TalentGroups.
     */
    skip?: number
    distinct?: TalentGroupScalarFieldEnum | TalentGroupScalarFieldEnum[]
  }

  /**
   * TalentGroup create
   */
  export type TalentGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a TalentGroup.
     */
    data: XOR<TalentGroupCreateInput, TalentGroupUncheckedCreateInput>
  }

  /**
   * TalentGroup createMany
   */
  export type TalentGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TalentGroups.
     */
    data: TalentGroupCreateManyInput | TalentGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TalentGroup createManyAndReturn
   */
  export type TalentGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * The data used to create many TalentGroups.
     */
    data: TalentGroupCreateManyInput | TalentGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TalentGroup update
   */
  export type TalentGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a TalentGroup.
     */
    data: XOR<TalentGroupUpdateInput, TalentGroupUncheckedUpdateInput>
    /**
     * Choose, which TalentGroup to update.
     */
    where: TalentGroupWhereUniqueInput
  }

  /**
   * TalentGroup updateMany
   */
  export type TalentGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TalentGroups.
     */
    data: XOR<TalentGroupUpdateManyMutationInput, TalentGroupUncheckedUpdateManyInput>
    /**
     * Filter which TalentGroups to update
     */
    where?: TalentGroupWhereInput
    /**
     * Limit how many TalentGroups to update.
     */
    limit?: number
  }

  /**
   * TalentGroup updateManyAndReturn
   */
  export type TalentGroupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * The data used to update TalentGroups.
     */
    data: XOR<TalentGroupUpdateManyMutationInput, TalentGroupUncheckedUpdateManyInput>
    /**
     * Filter which TalentGroups to update
     */
    where?: TalentGroupWhereInput
    /**
     * Limit how many TalentGroups to update.
     */
    limit?: number
  }

  /**
   * TalentGroup upsert
   */
  export type TalentGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the TalentGroup to update in case it exists.
     */
    where: TalentGroupWhereUniqueInput
    /**
     * In case the TalentGroup found by the `where` argument doesn't exist, create a new TalentGroup with this data.
     */
    create: XOR<TalentGroupCreateInput, TalentGroupUncheckedCreateInput>
    /**
     * In case the TalentGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TalentGroupUpdateInput, TalentGroupUncheckedUpdateInput>
  }

  /**
   * TalentGroup delete
   */
  export type TalentGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
    /**
     * Filter which TalentGroup to delete.
     */
    where: TalentGroupWhereUniqueInput
  }

  /**
   * TalentGroup deleteMany
   */
  export type TalentGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TalentGroups to delete
     */
    where?: TalentGroupWhereInput
    /**
     * Limit how many TalentGroups to delete.
     */
    limit?: number
  }

  /**
   * TalentGroup.talents
   */
  export type TalentGroup$talentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talent
     */
    select?: TalentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talent
     */
    omit?: TalentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentInclude<ExtArgs> | null
    where?: TalentWhereInput
    orderBy?: TalentOrderByWithRelationInput | TalentOrderByWithRelationInput[]
    cursor?: TalentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TalentScalarFieldEnum | TalentScalarFieldEnum[]
  }

  /**
   * TalentGroup without action
   */
  export type TalentGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TalentGroup
     */
    select?: TalentGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TalentGroup
     */
    omit?: TalentGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TalentGroupInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ProgramScalarFieldEnum: {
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

  export type ProgramScalarFieldEnum = (typeof ProgramScalarFieldEnum)[keyof typeof ProgramScalarFieldEnum]


  export const YouTubeChannelScalarFieldEnum: {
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

  export type YouTubeChannelScalarFieldEnum = (typeof YouTubeChannelScalarFieldEnum)[keyof typeof YouTubeChannelScalarFieldEnum]


  export const TalentScalarFieldEnum: {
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

  export type TalentScalarFieldEnum = (typeof TalentScalarFieldEnum)[keyof typeof TalentScalarFieldEnum]


  export const TalentGroupScalarFieldEnum: {
    id: 'id',
    name: 'name',
    icon: 'icon',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TalentGroupScalarFieldEnum = (typeof TalentGroupScalarFieldEnum)[keyof typeof TalentGroupScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ProgramWhereInput = {
    AND?: ProgramWhereInput | ProgramWhereInput[]
    OR?: ProgramWhereInput[]
    NOT?: ProgramWhereInput | ProgramWhereInput[]
    id?: IntFilter<"Program"> | number
    videoId?: StringFilter<"Program"> | string
    title?: StringFilter<"Program"> | string
    description?: StringFilter<"Program"> | string
    url?: StringFilter<"Program"> | string
    thumbnail?: StringFilter<"Program"> | string
    status?: IntFilter<"Program"> | number
    platform?: StringFilter<"Program"> | string
    scheduledStartTime?: DateTimeFilter<"Program"> | Date | string
    scheduledEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualStartTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    concurrentViewers?: IntNullableFilter<"Program"> | number | null
    viewCount?: IntNullableFilter<"Program"> | number | null
    duration?: IntNullableFilter<"Program"> | number | null
    talentId?: IntNullableFilter<"Program"> | number | null
    createdAt?: DateTimeFilter<"Program"> | Date | string
    updatedAt?: DateTimeFilter<"Program"> | Date | string
    talent?: XOR<TalentNullableScalarRelationFilter, TalentWhereInput> | null
    colaboTalents?: TalentListRelationFilter
  }

  export type ProgramOrderByWithRelationInput = {
    id?: SortOrder
    videoId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    url?: SortOrder
    thumbnail?: SortOrder
    status?: SortOrder
    platform?: SortOrder
    scheduledStartTime?: SortOrder
    scheduledEndTime?: SortOrderInput | SortOrder
    actualStartTime?: SortOrderInput | SortOrder
    actualEndTime?: SortOrderInput | SortOrder
    concurrentViewers?: SortOrderInput | SortOrder
    viewCount?: SortOrderInput | SortOrder
    duration?: SortOrderInput | SortOrder
    talentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    talent?: TalentOrderByWithRelationInput
    colaboTalents?: TalentOrderByRelationAggregateInput
  }

  export type ProgramWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    videoId?: string
    AND?: ProgramWhereInput | ProgramWhereInput[]
    OR?: ProgramWhereInput[]
    NOT?: ProgramWhereInput | ProgramWhereInput[]
    title?: StringFilter<"Program"> | string
    description?: StringFilter<"Program"> | string
    url?: StringFilter<"Program"> | string
    thumbnail?: StringFilter<"Program"> | string
    status?: IntFilter<"Program"> | number
    platform?: StringFilter<"Program"> | string
    scheduledStartTime?: DateTimeFilter<"Program"> | Date | string
    scheduledEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualStartTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    concurrentViewers?: IntNullableFilter<"Program"> | number | null
    viewCount?: IntNullableFilter<"Program"> | number | null
    duration?: IntNullableFilter<"Program"> | number | null
    talentId?: IntNullableFilter<"Program"> | number | null
    createdAt?: DateTimeFilter<"Program"> | Date | string
    updatedAt?: DateTimeFilter<"Program"> | Date | string
    talent?: XOR<TalentNullableScalarRelationFilter, TalentWhereInput> | null
    colaboTalents?: TalentListRelationFilter
  }, "id" | "videoId">

  export type ProgramOrderByWithAggregationInput = {
    id?: SortOrder
    videoId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    url?: SortOrder
    thumbnail?: SortOrder
    status?: SortOrder
    platform?: SortOrder
    scheduledStartTime?: SortOrder
    scheduledEndTime?: SortOrderInput | SortOrder
    actualStartTime?: SortOrderInput | SortOrder
    actualEndTime?: SortOrderInput | SortOrder
    concurrentViewers?: SortOrderInput | SortOrder
    viewCount?: SortOrderInput | SortOrder
    duration?: SortOrderInput | SortOrder
    talentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProgramCountOrderByAggregateInput
    _avg?: ProgramAvgOrderByAggregateInput
    _max?: ProgramMaxOrderByAggregateInput
    _min?: ProgramMinOrderByAggregateInput
    _sum?: ProgramSumOrderByAggregateInput
  }

  export type ProgramScalarWhereWithAggregatesInput = {
    AND?: ProgramScalarWhereWithAggregatesInput | ProgramScalarWhereWithAggregatesInput[]
    OR?: ProgramScalarWhereWithAggregatesInput[]
    NOT?: ProgramScalarWhereWithAggregatesInput | ProgramScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Program"> | number
    videoId?: StringWithAggregatesFilter<"Program"> | string
    title?: StringWithAggregatesFilter<"Program"> | string
    description?: StringWithAggregatesFilter<"Program"> | string
    url?: StringWithAggregatesFilter<"Program"> | string
    thumbnail?: StringWithAggregatesFilter<"Program"> | string
    status?: IntWithAggregatesFilter<"Program"> | number
    platform?: StringWithAggregatesFilter<"Program"> | string
    scheduledStartTime?: DateTimeWithAggregatesFilter<"Program"> | Date | string
    scheduledEndTime?: DateTimeNullableWithAggregatesFilter<"Program"> | Date | string | null
    actualStartTime?: DateTimeNullableWithAggregatesFilter<"Program"> | Date | string | null
    actualEndTime?: DateTimeNullableWithAggregatesFilter<"Program"> | Date | string | null
    concurrentViewers?: IntNullableWithAggregatesFilter<"Program"> | number | null
    viewCount?: IntNullableWithAggregatesFilter<"Program"> | number | null
    duration?: IntNullableWithAggregatesFilter<"Program"> | number | null
    talentId?: IntNullableWithAggregatesFilter<"Program"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Program"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Program"> | Date | string
  }

  export type YouTubeChannelWhereInput = {
    AND?: YouTubeChannelWhereInput | YouTubeChannelWhereInput[]
    OR?: YouTubeChannelWhereInput[]
    NOT?: YouTubeChannelWhereInput | YouTubeChannelWhereInput[]
    id?: IntFilter<"YouTubeChannel"> | number
    channelId?: StringFilter<"YouTubeChannel"> | string
    customUrl?: StringFilter<"YouTubeChannel"> | string
    talentId?: IntNullableFilter<"YouTubeChannel"> | number | null
    title?: StringFilter<"YouTubeChannel"> | string
    icon?: StringFilter<"YouTubeChannel"> | string
    bannerExternalUrl?: StringNullableFilter<"YouTubeChannel"> | string | null
    url?: StringFilter<"YouTubeChannel"> | string
    subscriberCount?: IntFilter<"YouTubeChannel"> | number
    callbackUrl?: StringFilter<"YouTubeChannel"> | string
    createdAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
    updatedAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
    talent?: XOR<TalentNullableScalarRelationFilter, TalentWhereInput> | null
  }

  export type YouTubeChannelOrderByWithRelationInput = {
    id?: SortOrder
    channelId?: SortOrder
    customUrl?: SortOrder
    talentId?: SortOrderInput | SortOrder
    title?: SortOrder
    icon?: SortOrder
    bannerExternalUrl?: SortOrderInput | SortOrder
    url?: SortOrder
    subscriberCount?: SortOrder
    callbackUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    talent?: TalentOrderByWithRelationInput
  }

  export type YouTubeChannelWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    channelId?: string
    customUrl?: string
    AND?: YouTubeChannelWhereInput | YouTubeChannelWhereInput[]
    OR?: YouTubeChannelWhereInput[]
    NOT?: YouTubeChannelWhereInput | YouTubeChannelWhereInput[]
    talentId?: IntNullableFilter<"YouTubeChannel"> | number | null
    title?: StringFilter<"YouTubeChannel"> | string
    icon?: StringFilter<"YouTubeChannel"> | string
    bannerExternalUrl?: StringNullableFilter<"YouTubeChannel"> | string | null
    url?: StringFilter<"YouTubeChannel"> | string
    subscriberCount?: IntFilter<"YouTubeChannel"> | number
    callbackUrl?: StringFilter<"YouTubeChannel"> | string
    createdAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
    updatedAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
    talent?: XOR<TalentNullableScalarRelationFilter, TalentWhereInput> | null
  }, "id" | "channelId" | "customUrl">

  export type YouTubeChannelOrderByWithAggregationInput = {
    id?: SortOrder
    channelId?: SortOrder
    customUrl?: SortOrder
    talentId?: SortOrderInput | SortOrder
    title?: SortOrder
    icon?: SortOrder
    bannerExternalUrl?: SortOrderInput | SortOrder
    url?: SortOrder
    subscriberCount?: SortOrder
    callbackUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: YouTubeChannelCountOrderByAggregateInput
    _avg?: YouTubeChannelAvgOrderByAggregateInput
    _max?: YouTubeChannelMaxOrderByAggregateInput
    _min?: YouTubeChannelMinOrderByAggregateInput
    _sum?: YouTubeChannelSumOrderByAggregateInput
  }

  export type YouTubeChannelScalarWhereWithAggregatesInput = {
    AND?: YouTubeChannelScalarWhereWithAggregatesInput | YouTubeChannelScalarWhereWithAggregatesInput[]
    OR?: YouTubeChannelScalarWhereWithAggregatesInput[]
    NOT?: YouTubeChannelScalarWhereWithAggregatesInput | YouTubeChannelScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"YouTubeChannel"> | number
    channelId?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    customUrl?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    talentId?: IntNullableWithAggregatesFilter<"YouTubeChannel"> | number | null
    title?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    icon?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    bannerExternalUrl?: StringNullableWithAggregatesFilter<"YouTubeChannel"> | string | null
    url?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    subscriberCount?: IntWithAggregatesFilter<"YouTubeChannel"> | number
    callbackUrl?: StringWithAggregatesFilter<"YouTubeChannel"> | string
    createdAt?: DateTimeWithAggregatesFilter<"YouTubeChannel"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"YouTubeChannel"> | Date | string
  }

  export type TalentWhereInput = {
    AND?: TalentWhereInput | TalentWhereInput[]
    OR?: TalentWhereInput[]
    NOT?: TalentWhereInput | TalentWhereInput[]
    id?: IntFilter<"Talent"> | number
    nameJp?: StringFilter<"Talent"> | string
    nameEn?: StringFilter<"Talent"> | string
    birthday?: DateTimeFilter<"Talent"> | Date | string
    debut?: DateTimeFilter<"Talent"> | Date | string
    icon?: StringFilter<"Talent"> | string
    youtubeSubscribers?: IntFilter<"Talent"> | number
    isGraduated?: BoolFilter<"Talent"> | boolean
    isGroup?: BoolFilter<"Talent"> | boolean
    createdAt?: DateTimeFilter<"Talent"> | Date | string
    updatedAt?: DateTimeFilter<"Talent"> | Date | string
    ytChannels?: YouTubeChannelListRelationFilter
    programs?: ProgramListRelationFilter
    colaboPrograms?: ProgramListRelationFilter
    talentGroups?: TalentGroupListRelationFilter
  }

  export type TalentOrderByWithRelationInput = {
    id?: SortOrder
    nameJp?: SortOrder
    nameEn?: SortOrder
    birthday?: SortOrder
    debut?: SortOrder
    icon?: SortOrder
    youtubeSubscribers?: SortOrder
    isGraduated?: SortOrder
    isGroup?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ytChannels?: YouTubeChannelOrderByRelationAggregateInput
    programs?: ProgramOrderByRelationAggregateInput
    colaboPrograms?: ProgramOrderByRelationAggregateInput
    talentGroups?: TalentGroupOrderByRelationAggregateInput
  }

  export type TalentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nameJp?: string
    nameEn?: string
    AND?: TalentWhereInput | TalentWhereInput[]
    OR?: TalentWhereInput[]
    NOT?: TalentWhereInput | TalentWhereInput[]
    birthday?: DateTimeFilter<"Talent"> | Date | string
    debut?: DateTimeFilter<"Talent"> | Date | string
    icon?: StringFilter<"Talent"> | string
    youtubeSubscribers?: IntFilter<"Talent"> | number
    isGraduated?: BoolFilter<"Talent"> | boolean
    isGroup?: BoolFilter<"Talent"> | boolean
    createdAt?: DateTimeFilter<"Talent"> | Date | string
    updatedAt?: DateTimeFilter<"Talent"> | Date | string
    ytChannels?: YouTubeChannelListRelationFilter
    programs?: ProgramListRelationFilter
    colaboPrograms?: ProgramListRelationFilter
    talentGroups?: TalentGroupListRelationFilter
  }, "id" | "nameJp" | "nameEn">

  export type TalentOrderByWithAggregationInput = {
    id?: SortOrder
    nameJp?: SortOrder
    nameEn?: SortOrder
    birthday?: SortOrder
    debut?: SortOrder
    icon?: SortOrder
    youtubeSubscribers?: SortOrder
    isGraduated?: SortOrder
    isGroup?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TalentCountOrderByAggregateInput
    _avg?: TalentAvgOrderByAggregateInput
    _max?: TalentMaxOrderByAggregateInput
    _min?: TalentMinOrderByAggregateInput
    _sum?: TalentSumOrderByAggregateInput
  }

  export type TalentScalarWhereWithAggregatesInput = {
    AND?: TalentScalarWhereWithAggregatesInput | TalentScalarWhereWithAggregatesInput[]
    OR?: TalentScalarWhereWithAggregatesInput[]
    NOT?: TalentScalarWhereWithAggregatesInput | TalentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Talent"> | number
    nameJp?: StringWithAggregatesFilter<"Talent"> | string
    nameEn?: StringWithAggregatesFilter<"Talent"> | string
    birthday?: DateTimeWithAggregatesFilter<"Talent"> | Date | string
    debut?: DateTimeWithAggregatesFilter<"Talent"> | Date | string
    icon?: StringWithAggregatesFilter<"Talent"> | string
    youtubeSubscribers?: IntWithAggregatesFilter<"Talent"> | number
    isGraduated?: BoolWithAggregatesFilter<"Talent"> | boolean
    isGroup?: BoolWithAggregatesFilter<"Talent"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Talent"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Talent"> | Date | string
  }

  export type TalentGroupWhereInput = {
    AND?: TalentGroupWhereInput | TalentGroupWhereInput[]
    OR?: TalentGroupWhereInput[]
    NOT?: TalentGroupWhereInput | TalentGroupWhereInput[]
    id?: IntFilter<"TalentGroup"> | number
    name?: StringFilter<"TalentGroup"> | string
    icon?: StringFilter<"TalentGroup"> | string
    createdAt?: DateTimeFilter<"TalentGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TalentGroup"> | Date | string
    talents?: TalentListRelationFilter
  }

  export type TalentGroupOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    talents?: TalentOrderByRelationAggregateInput
  }

  export type TalentGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TalentGroupWhereInput | TalentGroupWhereInput[]
    OR?: TalentGroupWhereInput[]
    NOT?: TalentGroupWhereInput | TalentGroupWhereInput[]
    name?: StringFilter<"TalentGroup"> | string
    icon?: StringFilter<"TalentGroup"> | string
    createdAt?: DateTimeFilter<"TalentGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TalentGroup"> | Date | string
    talents?: TalentListRelationFilter
  }, "id">

  export type TalentGroupOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TalentGroupCountOrderByAggregateInput
    _avg?: TalentGroupAvgOrderByAggregateInput
    _max?: TalentGroupMaxOrderByAggregateInput
    _min?: TalentGroupMinOrderByAggregateInput
    _sum?: TalentGroupSumOrderByAggregateInput
  }

  export type TalentGroupScalarWhereWithAggregatesInput = {
    AND?: TalentGroupScalarWhereWithAggregatesInput | TalentGroupScalarWhereWithAggregatesInput[]
    OR?: TalentGroupScalarWhereWithAggregatesInput[]
    NOT?: TalentGroupScalarWhereWithAggregatesInput | TalentGroupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TalentGroup"> | number
    name?: StringWithAggregatesFilter<"TalentGroup"> | string
    icon?: StringWithAggregatesFilter<"TalentGroup"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TalentGroup"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TalentGroup"> | Date | string
  }

  export type ProgramCreateInput = {
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    talent?: TalentCreateNestedOneWithoutProgramsInput
    colaboTalents?: TalentCreateNestedManyWithoutColaboProgramsInput
  }

  export type ProgramUncheckedCreateInput = {
    id?: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    talentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    colaboTalents?: TalentUncheckedCreateNestedManyWithoutColaboProgramsInput
  }

  export type ProgramUpdateInput = {
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    talent?: TalentUpdateOneWithoutProgramsNestedInput
    colaboTalents?: TalentUpdateManyWithoutColaboProgramsNestedInput
  }

  export type ProgramUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colaboTalents?: TalentUncheckedUpdateManyWithoutColaboProgramsNestedInput
  }

  export type ProgramCreateManyInput = {
    id?: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    talentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramUpdateManyMutationInput = {
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelCreateInput = {
    channelId: string
    customUrl: string
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
    talent?: TalentCreateNestedOneWithoutYtChannelsInput
  }

  export type YouTubeChannelUncheckedCreateInput = {
    id?: number
    channelId: string
    customUrl: string
    talentId?: number | null
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YouTubeChannelUpdateInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    talent?: TalentUpdateOneWithoutYtChannelsNestedInput
  }

  export type YouTubeChannelUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelCreateManyInput = {
    id?: number
    channelId: string
    customUrl: string
    talentId?: number | null
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YouTubeChannelUpdateManyMutationInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentCreateInput = {
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelCreateNestedManyWithoutTalentInput
    programs?: ProgramCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupCreateNestedManyWithoutTalentsInput
  }

  export type TalentUncheckedCreateInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput
    programs?: ProgramUncheckedCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupUncheckedCreateNestedManyWithoutTalentsInput
  }

  export type TalentUpdateInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUpdateManyWithoutTalentNestedInput
    programs?: ProgramUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput
    programs?: ProgramUncheckedUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput
  }

  export type TalentCreateManyInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TalentUpdateManyMutationInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentGroupCreateInput = {
    name: string
    icon: string
    createdAt?: Date | string
    updatedAt?: Date | string
    talents?: TalentCreateNestedManyWithoutTalentGroupsInput
  }

  export type TalentGroupUncheckedCreateInput = {
    id?: number
    name: string
    icon: string
    createdAt?: Date | string
    updatedAt?: Date | string
    talents?: TalentUncheckedCreateNestedManyWithoutTalentGroupsInput
  }

  export type TalentGroupUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    talents?: TalentUpdateManyWithoutTalentGroupsNestedInput
  }

  export type TalentGroupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    talents?: TalentUncheckedUpdateManyWithoutTalentGroupsNestedInput
  }

  export type TalentGroupCreateManyInput = {
    id?: number
    name: string
    icon: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TalentGroupUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentGroupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type TalentNullableScalarRelationFilter = {
    is?: TalentWhereInput | null
    isNot?: TalentWhereInput | null
  }

  export type TalentListRelationFilter = {
    every?: TalentWhereInput
    some?: TalentWhereInput
    none?: TalentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TalentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProgramCountOrderByAggregateInput = {
    id?: SortOrder
    videoId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    url?: SortOrder
    thumbnail?: SortOrder
    status?: SortOrder
    platform?: SortOrder
    scheduledStartTime?: SortOrder
    scheduledEndTime?: SortOrder
    actualStartTime?: SortOrder
    actualEndTime?: SortOrder
    concurrentViewers?: SortOrder
    viewCount?: SortOrder
    duration?: SortOrder
    talentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramAvgOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    concurrentViewers?: SortOrder
    viewCount?: SortOrder
    duration?: SortOrder
    talentId?: SortOrder
  }

  export type ProgramMaxOrderByAggregateInput = {
    id?: SortOrder
    videoId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    url?: SortOrder
    thumbnail?: SortOrder
    status?: SortOrder
    platform?: SortOrder
    scheduledStartTime?: SortOrder
    scheduledEndTime?: SortOrder
    actualStartTime?: SortOrder
    actualEndTime?: SortOrder
    concurrentViewers?: SortOrder
    viewCount?: SortOrder
    duration?: SortOrder
    talentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramMinOrderByAggregateInput = {
    id?: SortOrder
    videoId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    url?: SortOrder
    thumbnail?: SortOrder
    status?: SortOrder
    platform?: SortOrder
    scheduledStartTime?: SortOrder
    scheduledEndTime?: SortOrder
    actualStartTime?: SortOrder
    actualEndTime?: SortOrder
    concurrentViewers?: SortOrder
    viewCount?: SortOrder
    duration?: SortOrder
    talentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSumOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    concurrentViewers?: SortOrder
    viewCount?: SortOrder
    duration?: SortOrder
    talentId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type YouTubeChannelCountOrderByAggregateInput = {
    id?: SortOrder
    channelId?: SortOrder
    customUrl?: SortOrder
    talentId?: SortOrder
    title?: SortOrder
    icon?: SortOrder
    bannerExternalUrl?: SortOrder
    url?: SortOrder
    subscriberCount?: SortOrder
    callbackUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YouTubeChannelAvgOrderByAggregateInput = {
    id?: SortOrder
    talentId?: SortOrder
    subscriberCount?: SortOrder
  }

  export type YouTubeChannelMaxOrderByAggregateInput = {
    id?: SortOrder
    channelId?: SortOrder
    customUrl?: SortOrder
    talentId?: SortOrder
    title?: SortOrder
    icon?: SortOrder
    bannerExternalUrl?: SortOrder
    url?: SortOrder
    subscriberCount?: SortOrder
    callbackUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YouTubeChannelMinOrderByAggregateInput = {
    id?: SortOrder
    channelId?: SortOrder
    customUrl?: SortOrder
    talentId?: SortOrder
    title?: SortOrder
    icon?: SortOrder
    bannerExternalUrl?: SortOrder
    url?: SortOrder
    subscriberCount?: SortOrder
    callbackUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YouTubeChannelSumOrderByAggregateInput = {
    id?: SortOrder
    talentId?: SortOrder
    subscriberCount?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type YouTubeChannelListRelationFilter = {
    every?: YouTubeChannelWhereInput
    some?: YouTubeChannelWhereInput
    none?: YouTubeChannelWhereInput
  }

  export type ProgramListRelationFilter = {
    every?: ProgramWhereInput
    some?: ProgramWhereInput
    none?: ProgramWhereInput
  }

  export type TalentGroupListRelationFilter = {
    every?: TalentGroupWhereInput
    some?: TalentGroupWhereInput
    none?: TalentGroupWhereInput
  }

  export type YouTubeChannelOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProgramOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TalentGroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TalentCountOrderByAggregateInput = {
    id?: SortOrder
    nameJp?: SortOrder
    nameEn?: SortOrder
    birthday?: SortOrder
    debut?: SortOrder
    icon?: SortOrder
    youtubeSubscribers?: SortOrder
    isGraduated?: SortOrder
    isGroup?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentAvgOrderByAggregateInput = {
    id?: SortOrder
    youtubeSubscribers?: SortOrder
  }

  export type TalentMaxOrderByAggregateInput = {
    id?: SortOrder
    nameJp?: SortOrder
    nameEn?: SortOrder
    birthday?: SortOrder
    debut?: SortOrder
    icon?: SortOrder
    youtubeSubscribers?: SortOrder
    isGraduated?: SortOrder
    isGroup?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentMinOrderByAggregateInput = {
    id?: SortOrder
    nameJp?: SortOrder
    nameEn?: SortOrder
    birthday?: SortOrder
    debut?: SortOrder
    icon?: SortOrder
    youtubeSubscribers?: SortOrder
    isGraduated?: SortOrder
    isGroup?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentSumOrderByAggregateInput = {
    id?: SortOrder
    youtubeSubscribers?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type TalentGroupCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentGroupAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TalentGroupMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentGroupMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TalentGroupSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TalentCreateNestedOneWithoutProgramsInput = {
    create?: XOR<TalentCreateWithoutProgramsInput, TalentUncheckedCreateWithoutProgramsInput>
    connectOrCreate?: TalentCreateOrConnectWithoutProgramsInput
    connect?: TalentWhereUniqueInput
  }

  export type TalentCreateNestedManyWithoutColaboProgramsInput = {
    create?: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput> | TalentCreateWithoutColaboProgramsInput[] | TalentUncheckedCreateWithoutColaboProgramsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutColaboProgramsInput | TalentCreateOrConnectWithoutColaboProgramsInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
  }

  export type TalentUncheckedCreateNestedManyWithoutColaboProgramsInput = {
    create?: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput> | TalentCreateWithoutColaboProgramsInput[] | TalentUncheckedCreateWithoutColaboProgramsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutColaboProgramsInput | TalentCreateOrConnectWithoutColaboProgramsInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TalentUpdateOneWithoutProgramsNestedInput = {
    create?: XOR<TalentCreateWithoutProgramsInput, TalentUncheckedCreateWithoutProgramsInput>
    connectOrCreate?: TalentCreateOrConnectWithoutProgramsInput
    upsert?: TalentUpsertWithoutProgramsInput
    disconnect?: TalentWhereInput | boolean
    delete?: TalentWhereInput | boolean
    connect?: TalentWhereUniqueInput
    update?: XOR<XOR<TalentUpdateToOneWithWhereWithoutProgramsInput, TalentUpdateWithoutProgramsInput>, TalentUncheckedUpdateWithoutProgramsInput>
  }

  export type TalentUpdateManyWithoutColaboProgramsNestedInput = {
    create?: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput> | TalentCreateWithoutColaboProgramsInput[] | TalentUncheckedCreateWithoutColaboProgramsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutColaboProgramsInput | TalentCreateOrConnectWithoutColaboProgramsInput[]
    upsert?: TalentUpsertWithWhereUniqueWithoutColaboProgramsInput | TalentUpsertWithWhereUniqueWithoutColaboProgramsInput[]
    set?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    disconnect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    delete?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    update?: TalentUpdateWithWhereUniqueWithoutColaboProgramsInput | TalentUpdateWithWhereUniqueWithoutColaboProgramsInput[]
    updateMany?: TalentUpdateManyWithWhereWithoutColaboProgramsInput | TalentUpdateManyWithWhereWithoutColaboProgramsInput[]
    deleteMany?: TalentScalarWhereInput | TalentScalarWhereInput[]
  }

  export type TalentUncheckedUpdateManyWithoutColaboProgramsNestedInput = {
    create?: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput> | TalentCreateWithoutColaboProgramsInput[] | TalentUncheckedCreateWithoutColaboProgramsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutColaboProgramsInput | TalentCreateOrConnectWithoutColaboProgramsInput[]
    upsert?: TalentUpsertWithWhereUniqueWithoutColaboProgramsInput | TalentUpsertWithWhereUniqueWithoutColaboProgramsInput[]
    set?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    disconnect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    delete?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    update?: TalentUpdateWithWhereUniqueWithoutColaboProgramsInput | TalentUpdateWithWhereUniqueWithoutColaboProgramsInput[]
    updateMany?: TalentUpdateManyWithWhereWithoutColaboProgramsInput | TalentUpdateManyWithWhereWithoutColaboProgramsInput[]
    deleteMany?: TalentScalarWhereInput | TalentScalarWhereInput[]
  }

  export type TalentCreateNestedOneWithoutYtChannelsInput = {
    create?: XOR<TalentCreateWithoutYtChannelsInput, TalentUncheckedCreateWithoutYtChannelsInput>
    connectOrCreate?: TalentCreateOrConnectWithoutYtChannelsInput
    connect?: TalentWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type TalentUpdateOneWithoutYtChannelsNestedInput = {
    create?: XOR<TalentCreateWithoutYtChannelsInput, TalentUncheckedCreateWithoutYtChannelsInput>
    connectOrCreate?: TalentCreateOrConnectWithoutYtChannelsInput
    upsert?: TalentUpsertWithoutYtChannelsInput
    disconnect?: TalentWhereInput | boolean
    delete?: TalentWhereInput | boolean
    connect?: TalentWhereUniqueInput
    update?: XOR<XOR<TalentUpdateToOneWithWhereWithoutYtChannelsInput, TalentUpdateWithoutYtChannelsInput>, TalentUncheckedUpdateWithoutYtChannelsInput>
  }

  export type YouTubeChannelCreateNestedManyWithoutTalentInput = {
    create?: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput> | YouTubeChannelCreateWithoutTalentInput[] | YouTubeChannelUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: YouTubeChannelCreateOrConnectWithoutTalentInput | YouTubeChannelCreateOrConnectWithoutTalentInput[]
    createMany?: YouTubeChannelCreateManyTalentInputEnvelope
    connect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
  }

  export type ProgramCreateNestedManyWithoutTalentInput = {
    create?: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput> | ProgramCreateWithoutTalentInput[] | ProgramUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutTalentInput | ProgramCreateOrConnectWithoutTalentInput[]
    createMany?: ProgramCreateManyTalentInputEnvelope
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
  }

  export type ProgramCreateNestedManyWithoutColaboTalentsInput = {
    create?: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput> | ProgramCreateWithoutColaboTalentsInput[] | ProgramUncheckedCreateWithoutColaboTalentsInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutColaboTalentsInput | ProgramCreateOrConnectWithoutColaboTalentsInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
  }

  export type TalentGroupCreateNestedManyWithoutTalentsInput = {
    create?: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput> | TalentGroupCreateWithoutTalentsInput[] | TalentGroupUncheckedCreateWithoutTalentsInput[]
    connectOrCreate?: TalentGroupCreateOrConnectWithoutTalentsInput | TalentGroupCreateOrConnectWithoutTalentsInput[]
    connect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
  }

  export type YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput = {
    create?: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput> | YouTubeChannelCreateWithoutTalentInput[] | YouTubeChannelUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: YouTubeChannelCreateOrConnectWithoutTalentInput | YouTubeChannelCreateOrConnectWithoutTalentInput[]
    createMany?: YouTubeChannelCreateManyTalentInputEnvelope
    connect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
  }

  export type ProgramUncheckedCreateNestedManyWithoutTalentInput = {
    create?: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput> | ProgramCreateWithoutTalentInput[] | ProgramUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutTalentInput | ProgramCreateOrConnectWithoutTalentInput[]
    createMany?: ProgramCreateManyTalentInputEnvelope
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
  }

  export type ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput = {
    create?: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput> | ProgramCreateWithoutColaboTalentsInput[] | ProgramUncheckedCreateWithoutColaboTalentsInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutColaboTalentsInput | ProgramCreateOrConnectWithoutColaboTalentsInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
  }

  export type TalentGroupUncheckedCreateNestedManyWithoutTalentsInput = {
    create?: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput> | TalentGroupCreateWithoutTalentsInput[] | TalentGroupUncheckedCreateWithoutTalentsInput[]
    connectOrCreate?: TalentGroupCreateOrConnectWithoutTalentsInput | TalentGroupCreateOrConnectWithoutTalentsInput[]
    connect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type YouTubeChannelUpdateManyWithoutTalentNestedInput = {
    create?: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput> | YouTubeChannelCreateWithoutTalentInput[] | YouTubeChannelUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: YouTubeChannelCreateOrConnectWithoutTalentInput | YouTubeChannelCreateOrConnectWithoutTalentInput[]
    upsert?: YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput | YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput[]
    createMany?: YouTubeChannelCreateManyTalentInputEnvelope
    set?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    disconnect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    delete?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    connect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    update?: YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput | YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput[]
    updateMany?: YouTubeChannelUpdateManyWithWhereWithoutTalentInput | YouTubeChannelUpdateManyWithWhereWithoutTalentInput[]
    deleteMany?: YouTubeChannelScalarWhereInput | YouTubeChannelScalarWhereInput[]
  }

  export type ProgramUpdateManyWithoutTalentNestedInput = {
    create?: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput> | ProgramCreateWithoutTalentInput[] | ProgramUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutTalentInput | ProgramCreateOrConnectWithoutTalentInput[]
    upsert?: ProgramUpsertWithWhereUniqueWithoutTalentInput | ProgramUpsertWithWhereUniqueWithoutTalentInput[]
    createMany?: ProgramCreateManyTalentInputEnvelope
    set?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    disconnect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    delete?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    update?: ProgramUpdateWithWhereUniqueWithoutTalentInput | ProgramUpdateWithWhereUniqueWithoutTalentInput[]
    updateMany?: ProgramUpdateManyWithWhereWithoutTalentInput | ProgramUpdateManyWithWhereWithoutTalentInput[]
    deleteMany?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
  }

  export type ProgramUpdateManyWithoutColaboTalentsNestedInput = {
    create?: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput> | ProgramCreateWithoutColaboTalentsInput[] | ProgramUncheckedCreateWithoutColaboTalentsInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutColaboTalentsInput | ProgramCreateOrConnectWithoutColaboTalentsInput[]
    upsert?: ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput | ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput[]
    set?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    disconnect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    delete?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    update?: ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput | ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput[]
    updateMany?: ProgramUpdateManyWithWhereWithoutColaboTalentsInput | ProgramUpdateManyWithWhereWithoutColaboTalentsInput[]
    deleteMany?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
  }

  export type TalentGroupUpdateManyWithoutTalentsNestedInput = {
    create?: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput> | TalentGroupCreateWithoutTalentsInput[] | TalentGroupUncheckedCreateWithoutTalentsInput[]
    connectOrCreate?: TalentGroupCreateOrConnectWithoutTalentsInput | TalentGroupCreateOrConnectWithoutTalentsInput[]
    upsert?: TalentGroupUpsertWithWhereUniqueWithoutTalentsInput | TalentGroupUpsertWithWhereUniqueWithoutTalentsInput[]
    set?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    disconnect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    delete?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    connect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    update?: TalentGroupUpdateWithWhereUniqueWithoutTalentsInput | TalentGroupUpdateWithWhereUniqueWithoutTalentsInput[]
    updateMany?: TalentGroupUpdateManyWithWhereWithoutTalentsInput | TalentGroupUpdateManyWithWhereWithoutTalentsInput[]
    deleteMany?: TalentGroupScalarWhereInput | TalentGroupScalarWhereInput[]
  }

  export type YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput = {
    create?: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput> | YouTubeChannelCreateWithoutTalentInput[] | YouTubeChannelUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: YouTubeChannelCreateOrConnectWithoutTalentInput | YouTubeChannelCreateOrConnectWithoutTalentInput[]
    upsert?: YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput | YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput[]
    createMany?: YouTubeChannelCreateManyTalentInputEnvelope
    set?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    disconnect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    delete?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    connect?: YouTubeChannelWhereUniqueInput | YouTubeChannelWhereUniqueInput[]
    update?: YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput | YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput[]
    updateMany?: YouTubeChannelUpdateManyWithWhereWithoutTalentInput | YouTubeChannelUpdateManyWithWhereWithoutTalentInput[]
    deleteMany?: YouTubeChannelScalarWhereInput | YouTubeChannelScalarWhereInput[]
  }

  export type ProgramUncheckedUpdateManyWithoutTalentNestedInput = {
    create?: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput> | ProgramCreateWithoutTalentInput[] | ProgramUncheckedCreateWithoutTalentInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutTalentInput | ProgramCreateOrConnectWithoutTalentInput[]
    upsert?: ProgramUpsertWithWhereUniqueWithoutTalentInput | ProgramUpsertWithWhereUniqueWithoutTalentInput[]
    createMany?: ProgramCreateManyTalentInputEnvelope
    set?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    disconnect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    delete?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    update?: ProgramUpdateWithWhereUniqueWithoutTalentInput | ProgramUpdateWithWhereUniqueWithoutTalentInput[]
    updateMany?: ProgramUpdateManyWithWhereWithoutTalentInput | ProgramUpdateManyWithWhereWithoutTalentInput[]
    deleteMany?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
  }

  export type ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput = {
    create?: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput> | ProgramCreateWithoutColaboTalentsInput[] | ProgramUncheckedCreateWithoutColaboTalentsInput[]
    connectOrCreate?: ProgramCreateOrConnectWithoutColaboTalentsInput | ProgramCreateOrConnectWithoutColaboTalentsInput[]
    upsert?: ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput | ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput[]
    set?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    disconnect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    delete?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    connect?: ProgramWhereUniqueInput | ProgramWhereUniqueInput[]
    update?: ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput | ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput[]
    updateMany?: ProgramUpdateManyWithWhereWithoutColaboTalentsInput | ProgramUpdateManyWithWhereWithoutColaboTalentsInput[]
    deleteMany?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
  }

  export type TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput = {
    create?: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput> | TalentGroupCreateWithoutTalentsInput[] | TalentGroupUncheckedCreateWithoutTalentsInput[]
    connectOrCreate?: TalentGroupCreateOrConnectWithoutTalentsInput | TalentGroupCreateOrConnectWithoutTalentsInput[]
    upsert?: TalentGroupUpsertWithWhereUniqueWithoutTalentsInput | TalentGroupUpsertWithWhereUniqueWithoutTalentsInput[]
    set?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    disconnect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    delete?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    connect?: TalentGroupWhereUniqueInput | TalentGroupWhereUniqueInput[]
    update?: TalentGroupUpdateWithWhereUniqueWithoutTalentsInput | TalentGroupUpdateWithWhereUniqueWithoutTalentsInput[]
    updateMany?: TalentGroupUpdateManyWithWhereWithoutTalentsInput | TalentGroupUpdateManyWithWhereWithoutTalentsInput[]
    deleteMany?: TalentGroupScalarWhereInput | TalentGroupScalarWhereInput[]
  }

  export type TalentCreateNestedManyWithoutTalentGroupsInput = {
    create?: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput> | TalentCreateWithoutTalentGroupsInput[] | TalentUncheckedCreateWithoutTalentGroupsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutTalentGroupsInput | TalentCreateOrConnectWithoutTalentGroupsInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
  }

  export type TalentUncheckedCreateNestedManyWithoutTalentGroupsInput = {
    create?: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput> | TalentCreateWithoutTalentGroupsInput[] | TalentUncheckedCreateWithoutTalentGroupsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutTalentGroupsInput | TalentCreateOrConnectWithoutTalentGroupsInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
  }

  export type TalentUpdateManyWithoutTalentGroupsNestedInput = {
    create?: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput> | TalentCreateWithoutTalentGroupsInput[] | TalentUncheckedCreateWithoutTalentGroupsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutTalentGroupsInput | TalentCreateOrConnectWithoutTalentGroupsInput[]
    upsert?: TalentUpsertWithWhereUniqueWithoutTalentGroupsInput | TalentUpsertWithWhereUniqueWithoutTalentGroupsInput[]
    set?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    disconnect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    delete?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    update?: TalentUpdateWithWhereUniqueWithoutTalentGroupsInput | TalentUpdateWithWhereUniqueWithoutTalentGroupsInput[]
    updateMany?: TalentUpdateManyWithWhereWithoutTalentGroupsInput | TalentUpdateManyWithWhereWithoutTalentGroupsInput[]
    deleteMany?: TalentScalarWhereInput | TalentScalarWhereInput[]
  }

  export type TalentUncheckedUpdateManyWithoutTalentGroupsNestedInput = {
    create?: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput> | TalentCreateWithoutTalentGroupsInput[] | TalentUncheckedCreateWithoutTalentGroupsInput[]
    connectOrCreate?: TalentCreateOrConnectWithoutTalentGroupsInput | TalentCreateOrConnectWithoutTalentGroupsInput[]
    upsert?: TalentUpsertWithWhereUniqueWithoutTalentGroupsInput | TalentUpsertWithWhereUniqueWithoutTalentGroupsInput[]
    set?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    disconnect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    delete?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    connect?: TalentWhereUniqueInput | TalentWhereUniqueInput[]
    update?: TalentUpdateWithWhereUniqueWithoutTalentGroupsInput | TalentUpdateWithWhereUniqueWithoutTalentGroupsInput[]
    updateMany?: TalentUpdateManyWithWhereWithoutTalentGroupsInput | TalentUpdateManyWithWhereWithoutTalentGroupsInput[]
    deleteMany?: TalentScalarWhereInput | TalentScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type TalentCreateWithoutProgramsInput = {
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupCreateNestedManyWithoutTalentsInput
  }

  export type TalentUncheckedCreateWithoutProgramsInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupUncheckedCreateNestedManyWithoutTalentsInput
  }

  export type TalentCreateOrConnectWithoutProgramsInput = {
    where: TalentWhereUniqueInput
    create: XOR<TalentCreateWithoutProgramsInput, TalentUncheckedCreateWithoutProgramsInput>
  }

  export type TalentCreateWithoutColaboProgramsInput = {
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelCreateNestedManyWithoutTalentInput
    programs?: ProgramCreateNestedManyWithoutTalentInput
    talentGroups?: TalentGroupCreateNestedManyWithoutTalentsInput
  }

  export type TalentUncheckedCreateWithoutColaboProgramsInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput
    programs?: ProgramUncheckedCreateNestedManyWithoutTalentInput
    talentGroups?: TalentGroupUncheckedCreateNestedManyWithoutTalentsInput
  }

  export type TalentCreateOrConnectWithoutColaboProgramsInput = {
    where: TalentWhereUniqueInput
    create: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput>
  }

  export type TalentUpsertWithoutProgramsInput = {
    update: XOR<TalentUpdateWithoutProgramsInput, TalentUncheckedUpdateWithoutProgramsInput>
    create: XOR<TalentCreateWithoutProgramsInput, TalentUncheckedCreateWithoutProgramsInput>
    where?: TalentWhereInput
  }

  export type TalentUpdateToOneWithWhereWithoutProgramsInput = {
    where?: TalentWhereInput
    data: XOR<TalentUpdateWithoutProgramsInput, TalentUncheckedUpdateWithoutProgramsInput>
  }

  export type TalentUpdateWithoutProgramsInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUncheckedUpdateWithoutProgramsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUpsertWithWhereUniqueWithoutColaboProgramsInput = {
    where: TalentWhereUniqueInput
    update: XOR<TalentUpdateWithoutColaboProgramsInput, TalentUncheckedUpdateWithoutColaboProgramsInput>
    create: XOR<TalentCreateWithoutColaboProgramsInput, TalentUncheckedCreateWithoutColaboProgramsInput>
  }

  export type TalentUpdateWithWhereUniqueWithoutColaboProgramsInput = {
    where: TalentWhereUniqueInput
    data: XOR<TalentUpdateWithoutColaboProgramsInput, TalentUncheckedUpdateWithoutColaboProgramsInput>
  }

  export type TalentUpdateManyWithWhereWithoutColaboProgramsInput = {
    where: TalentScalarWhereInput
    data: XOR<TalentUpdateManyMutationInput, TalentUncheckedUpdateManyWithoutColaboProgramsInput>
  }

  export type TalentScalarWhereInput = {
    AND?: TalentScalarWhereInput | TalentScalarWhereInput[]
    OR?: TalentScalarWhereInput[]
    NOT?: TalentScalarWhereInput | TalentScalarWhereInput[]
    id?: IntFilter<"Talent"> | number
    nameJp?: StringFilter<"Talent"> | string
    nameEn?: StringFilter<"Talent"> | string
    birthday?: DateTimeFilter<"Talent"> | Date | string
    debut?: DateTimeFilter<"Talent"> | Date | string
    icon?: StringFilter<"Talent"> | string
    youtubeSubscribers?: IntFilter<"Talent"> | number
    isGraduated?: BoolFilter<"Talent"> | boolean
    isGroup?: BoolFilter<"Talent"> | boolean
    createdAt?: DateTimeFilter<"Talent"> | Date | string
    updatedAt?: DateTimeFilter<"Talent"> | Date | string
  }

  export type TalentCreateWithoutYtChannelsInput = {
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    programs?: ProgramCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupCreateNestedManyWithoutTalentsInput
  }

  export type TalentUncheckedCreateWithoutYtChannelsInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    programs?: ProgramUncheckedCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput
    talentGroups?: TalentGroupUncheckedCreateNestedManyWithoutTalentsInput
  }

  export type TalentCreateOrConnectWithoutYtChannelsInput = {
    where: TalentWhereUniqueInput
    create: XOR<TalentCreateWithoutYtChannelsInput, TalentUncheckedCreateWithoutYtChannelsInput>
  }

  export type TalentUpsertWithoutYtChannelsInput = {
    update: XOR<TalentUpdateWithoutYtChannelsInput, TalentUncheckedUpdateWithoutYtChannelsInput>
    create: XOR<TalentCreateWithoutYtChannelsInput, TalentUncheckedCreateWithoutYtChannelsInput>
    where?: TalentWhereInput
  }

  export type TalentUpdateToOneWithWhereWithoutYtChannelsInput = {
    where?: TalentWhereInput
    data: XOR<TalentUpdateWithoutYtChannelsInput, TalentUncheckedUpdateWithoutYtChannelsInput>
  }

  export type TalentUpdateWithoutYtChannelsInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programs?: ProgramUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUncheckedUpdateWithoutYtChannelsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programs?: ProgramUncheckedUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput
    talentGroups?: TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput
  }

  export type YouTubeChannelCreateWithoutTalentInput = {
    channelId: string
    customUrl: string
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YouTubeChannelUncheckedCreateWithoutTalentInput = {
    id?: number
    channelId: string
    customUrl: string
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YouTubeChannelCreateOrConnectWithoutTalentInput = {
    where: YouTubeChannelWhereUniqueInput
    create: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput>
  }

  export type YouTubeChannelCreateManyTalentInputEnvelope = {
    data: YouTubeChannelCreateManyTalentInput | YouTubeChannelCreateManyTalentInput[]
    skipDuplicates?: boolean
  }

  export type ProgramCreateWithoutTalentInput = {
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    colaboTalents?: TalentCreateNestedManyWithoutColaboProgramsInput
  }

  export type ProgramUncheckedCreateWithoutTalentInput = {
    id?: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    colaboTalents?: TalentUncheckedCreateNestedManyWithoutColaboProgramsInput
  }

  export type ProgramCreateOrConnectWithoutTalentInput = {
    where: ProgramWhereUniqueInput
    create: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput>
  }

  export type ProgramCreateManyTalentInputEnvelope = {
    data: ProgramCreateManyTalentInput | ProgramCreateManyTalentInput[]
    skipDuplicates?: boolean
  }

  export type ProgramCreateWithoutColaboTalentsInput = {
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    talent?: TalentCreateNestedOneWithoutProgramsInput
  }

  export type ProgramUncheckedCreateWithoutColaboTalentsInput = {
    id?: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    talentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramCreateOrConnectWithoutColaboTalentsInput = {
    where: ProgramWhereUniqueInput
    create: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput>
  }

  export type TalentGroupCreateWithoutTalentsInput = {
    name: string
    icon: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TalentGroupUncheckedCreateWithoutTalentsInput = {
    id?: number
    name: string
    icon: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TalentGroupCreateOrConnectWithoutTalentsInput = {
    where: TalentGroupWhereUniqueInput
    create: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput>
  }

  export type YouTubeChannelUpsertWithWhereUniqueWithoutTalentInput = {
    where: YouTubeChannelWhereUniqueInput
    update: XOR<YouTubeChannelUpdateWithoutTalentInput, YouTubeChannelUncheckedUpdateWithoutTalentInput>
    create: XOR<YouTubeChannelCreateWithoutTalentInput, YouTubeChannelUncheckedCreateWithoutTalentInput>
  }

  export type YouTubeChannelUpdateWithWhereUniqueWithoutTalentInput = {
    where: YouTubeChannelWhereUniqueInput
    data: XOR<YouTubeChannelUpdateWithoutTalentInput, YouTubeChannelUncheckedUpdateWithoutTalentInput>
  }

  export type YouTubeChannelUpdateManyWithWhereWithoutTalentInput = {
    where: YouTubeChannelScalarWhereInput
    data: XOR<YouTubeChannelUpdateManyMutationInput, YouTubeChannelUncheckedUpdateManyWithoutTalentInput>
  }

  export type YouTubeChannelScalarWhereInput = {
    AND?: YouTubeChannelScalarWhereInput | YouTubeChannelScalarWhereInput[]
    OR?: YouTubeChannelScalarWhereInput[]
    NOT?: YouTubeChannelScalarWhereInput | YouTubeChannelScalarWhereInput[]
    id?: IntFilter<"YouTubeChannel"> | number
    channelId?: StringFilter<"YouTubeChannel"> | string
    customUrl?: StringFilter<"YouTubeChannel"> | string
    talentId?: IntNullableFilter<"YouTubeChannel"> | number | null
    title?: StringFilter<"YouTubeChannel"> | string
    icon?: StringFilter<"YouTubeChannel"> | string
    bannerExternalUrl?: StringNullableFilter<"YouTubeChannel"> | string | null
    url?: StringFilter<"YouTubeChannel"> | string
    subscriberCount?: IntFilter<"YouTubeChannel"> | number
    callbackUrl?: StringFilter<"YouTubeChannel"> | string
    createdAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
    updatedAt?: DateTimeFilter<"YouTubeChannel"> | Date | string
  }

  export type ProgramUpsertWithWhereUniqueWithoutTalentInput = {
    where: ProgramWhereUniqueInput
    update: XOR<ProgramUpdateWithoutTalentInput, ProgramUncheckedUpdateWithoutTalentInput>
    create: XOR<ProgramCreateWithoutTalentInput, ProgramUncheckedCreateWithoutTalentInput>
  }

  export type ProgramUpdateWithWhereUniqueWithoutTalentInput = {
    where: ProgramWhereUniqueInput
    data: XOR<ProgramUpdateWithoutTalentInput, ProgramUncheckedUpdateWithoutTalentInput>
  }

  export type ProgramUpdateManyWithWhereWithoutTalentInput = {
    where: ProgramScalarWhereInput
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyWithoutTalentInput>
  }

  export type ProgramScalarWhereInput = {
    AND?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
    OR?: ProgramScalarWhereInput[]
    NOT?: ProgramScalarWhereInput | ProgramScalarWhereInput[]
    id?: IntFilter<"Program"> | number
    videoId?: StringFilter<"Program"> | string
    title?: StringFilter<"Program"> | string
    description?: StringFilter<"Program"> | string
    url?: StringFilter<"Program"> | string
    thumbnail?: StringFilter<"Program"> | string
    status?: IntFilter<"Program"> | number
    platform?: StringFilter<"Program"> | string
    scheduledStartTime?: DateTimeFilter<"Program"> | Date | string
    scheduledEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualStartTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    actualEndTime?: DateTimeNullableFilter<"Program"> | Date | string | null
    concurrentViewers?: IntNullableFilter<"Program"> | number | null
    viewCount?: IntNullableFilter<"Program"> | number | null
    duration?: IntNullableFilter<"Program"> | number | null
    talentId?: IntNullableFilter<"Program"> | number | null
    createdAt?: DateTimeFilter<"Program"> | Date | string
    updatedAt?: DateTimeFilter<"Program"> | Date | string
  }

  export type ProgramUpsertWithWhereUniqueWithoutColaboTalentsInput = {
    where: ProgramWhereUniqueInput
    update: XOR<ProgramUpdateWithoutColaboTalentsInput, ProgramUncheckedUpdateWithoutColaboTalentsInput>
    create: XOR<ProgramCreateWithoutColaboTalentsInput, ProgramUncheckedCreateWithoutColaboTalentsInput>
  }

  export type ProgramUpdateWithWhereUniqueWithoutColaboTalentsInput = {
    where: ProgramWhereUniqueInput
    data: XOR<ProgramUpdateWithoutColaboTalentsInput, ProgramUncheckedUpdateWithoutColaboTalentsInput>
  }

  export type ProgramUpdateManyWithWhereWithoutColaboTalentsInput = {
    where: ProgramScalarWhereInput
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyWithoutColaboTalentsInput>
  }

  export type TalentGroupUpsertWithWhereUniqueWithoutTalentsInput = {
    where: TalentGroupWhereUniqueInput
    update: XOR<TalentGroupUpdateWithoutTalentsInput, TalentGroupUncheckedUpdateWithoutTalentsInput>
    create: XOR<TalentGroupCreateWithoutTalentsInput, TalentGroupUncheckedCreateWithoutTalentsInput>
  }

  export type TalentGroupUpdateWithWhereUniqueWithoutTalentsInput = {
    where: TalentGroupWhereUniqueInput
    data: XOR<TalentGroupUpdateWithoutTalentsInput, TalentGroupUncheckedUpdateWithoutTalentsInput>
  }

  export type TalentGroupUpdateManyWithWhereWithoutTalentsInput = {
    where: TalentGroupScalarWhereInput
    data: XOR<TalentGroupUpdateManyMutationInput, TalentGroupUncheckedUpdateManyWithoutTalentsInput>
  }

  export type TalentGroupScalarWhereInput = {
    AND?: TalentGroupScalarWhereInput | TalentGroupScalarWhereInput[]
    OR?: TalentGroupScalarWhereInput[]
    NOT?: TalentGroupScalarWhereInput | TalentGroupScalarWhereInput[]
    id?: IntFilter<"TalentGroup"> | number
    name?: StringFilter<"TalentGroup"> | string
    icon?: StringFilter<"TalentGroup"> | string
    createdAt?: DateTimeFilter<"TalentGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TalentGroup"> | Date | string
  }

  export type TalentCreateWithoutTalentGroupsInput = {
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelCreateNestedManyWithoutTalentInput
    programs?: ProgramCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramCreateNestedManyWithoutColaboTalentsInput
  }

  export type TalentUncheckedCreateWithoutTalentGroupsInput = {
    id?: number
    nameJp: string
    nameEn: string
    birthday: Date | string
    debut: Date | string
    icon: string
    youtubeSubscribers?: number
    isGraduated?: boolean
    isGroup?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    ytChannels?: YouTubeChannelUncheckedCreateNestedManyWithoutTalentInput
    programs?: ProgramUncheckedCreateNestedManyWithoutTalentInput
    colaboPrograms?: ProgramUncheckedCreateNestedManyWithoutColaboTalentsInput
  }

  export type TalentCreateOrConnectWithoutTalentGroupsInput = {
    where: TalentWhereUniqueInput
    create: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput>
  }

  export type TalentUpsertWithWhereUniqueWithoutTalentGroupsInput = {
    where: TalentWhereUniqueInput
    update: XOR<TalentUpdateWithoutTalentGroupsInput, TalentUncheckedUpdateWithoutTalentGroupsInput>
    create: XOR<TalentCreateWithoutTalentGroupsInput, TalentUncheckedCreateWithoutTalentGroupsInput>
  }

  export type TalentUpdateWithWhereUniqueWithoutTalentGroupsInput = {
    where: TalentWhereUniqueInput
    data: XOR<TalentUpdateWithoutTalentGroupsInput, TalentUncheckedUpdateWithoutTalentGroupsInput>
  }

  export type TalentUpdateManyWithWhereWithoutTalentGroupsInput = {
    where: TalentScalarWhereInput
    data: XOR<TalentUpdateManyMutationInput, TalentUncheckedUpdateManyWithoutTalentGroupsInput>
  }

  export type TalentUpdateWithoutColaboProgramsInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUpdateManyWithoutTalentNestedInput
    programs?: ProgramUpdateManyWithoutTalentNestedInput
    talentGroups?: TalentGroupUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUncheckedUpdateWithoutColaboProgramsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput
    programs?: ProgramUncheckedUpdateManyWithoutTalentNestedInput
    talentGroups?: TalentGroupUncheckedUpdateManyWithoutTalentsNestedInput
  }

  export type TalentUncheckedUpdateManyWithoutColaboProgramsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelCreateManyTalentInput = {
    id?: number
    channelId: string
    customUrl: string
    title: string
    icon: string
    bannerExternalUrl?: string | null
    url: string
    subscriberCount: number
    callbackUrl: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramCreateManyTalentInput = {
    id?: number
    videoId: string
    title: string
    description: string
    url: string
    thumbnail: string
    status: number
    platform: string
    scheduledStartTime: Date | string
    scheduledEndTime?: Date | string | null
    actualStartTime?: Date | string | null
    actualEndTime?: Date | string | null
    concurrentViewers?: number | null
    viewCount?: number | null
    duration?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YouTubeChannelUpdateWithoutTalentInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelUncheckedUpdateWithoutTalentInput = {
    id?: IntFieldUpdateOperationsInput | number
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YouTubeChannelUncheckedUpdateManyWithoutTalentInput = {
    id?: IntFieldUpdateOperationsInput | number
    channelId?: StringFieldUpdateOperationsInput | string
    customUrl?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    bannerExternalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    url?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    callbackUrl?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUpdateWithoutTalentInput = {
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colaboTalents?: TalentUpdateManyWithoutColaboProgramsNestedInput
  }

  export type ProgramUncheckedUpdateWithoutTalentInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colaboTalents?: TalentUncheckedUpdateManyWithoutColaboProgramsNestedInput
  }

  export type ProgramUncheckedUpdateManyWithoutTalentInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUpdateWithoutColaboTalentsInput = {
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    talent?: TalentUpdateOneWithoutProgramsNestedInput
  }

  export type ProgramUncheckedUpdateWithoutColaboTalentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUncheckedUpdateManyWithoutColaboTalentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    videoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    status?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    scheduledStartTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scheduledEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actualEndTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    concurrentViewers?: NullableIntFieldUpdateOperationsInput | number | null
    viewCount?: NullableIntFieldUpdateOperationsInput | number | null
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    talentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentGroupUpdateWithoutTalentsInput = {
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentGroupUncheckedUpdateWithoutTalentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentGroupUncheckedUpdateManyWithoutTalentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentUpdateWithoutTalentGroupsInput = {
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUpdateManyWithoutTalentNestedInput
    programs?: ProgramUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUpdateManyWithoutColaboTalentsNestedInput
  }

  export type TalentUncheckedUpdateWithoutTalentGroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ytChannels?: YouTubeChannelUncheckedUpdateManyWithoutTalentNestedInput
    programs?: ProgramUncheckedUpdateManyWithoutTalentNestedInput
    colaboPrograms?: ProgramUncheckedUpdateManyWithoutColaboTalentsNestedInput
  }

  export type TalentUncheckedUpdateManyWithoutTalentGroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    nameJp?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    birthday?: DateTimeFieldUpdateOperationsInput | Date | string
    debut?: DateTimeFieldUpdateOperationsInput | Date | string
    icon?: StringFieldUpdateOperationsInput | string
    youtubeSubscribers?: IntFieldUpdateOperationsInput | number
    isGraduated?: BoolFieldUpdateOperationsInput | boolean
    isGroup?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}