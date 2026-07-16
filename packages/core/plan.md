このファイルは、coreパッケージの開発方針について記述されたものです。以下の内容に必ず従って開発を進めてください。

## 開発の背景

現在、アプリケーションロジックがworker, web, adminなど様々な場所に点在しています。これらのロジックをcoreにまとめて、ロジックの重複を防ぐことがで狙いです。 また、一元化することによって開発スピードを上げることも目的としています。

## 各ドメインについて

各ドメインのフィールドについてはdbパッケージのschema.prismaを参考にしてください。

### Program

ライブ配信についての情報です。

statusは以下のようになっています。

- 0: 配信予定
- 1: 配信中
- 2: 配信終了

platformフィールドには、YouTube, Twitch, TwitCastingが入ります。

concurrentViewersは同時接続人数です。配信中以外はnullになります。
viewCountは再生回数です。配信予定時はnullになります。

isEmbeddableはYouTubeの埋め込み可能動画と、Twitchの配信中のプログラムのみtrueになります。

collaboTalentsは、YouTubeの場合でかつ概要欄にコラボタレントのユーザー名が記載されている場合に存在します。

### Channel (YouTubeChannel)

タレントのチャンネルです。開発開始時のなごりで、DBのテーブル名はYouTubeChannelになっています。YouTube, Twitch, TwitCastingに対応しています。

channelIdには、APIアクセスに必要なIDが入ります。

customUrlには、実際にurlに表示されるユーザー名などを表示します。

- YouTube: @から始まるカスタムURL
- Twitch: channelのloginフィールドから取れるログイン名
- Twicas: user.screen_idから取れるスクリーンID

bannerExternalUrlは現在YouTubeのみ有効です。

platformフィールドには、YouTube, Twitch, TwitCastingが入ります。

callbackUrlは現在使用していません。

### Talent

icon,banner, youtubeChannelUrl, youtubeSubscribersは紐付けられたChannelの中で一番登録者が多いものを使用します(YouTube以外でもOK)。

isGraduatedは、卒業している場合にtrueになります。これがtrueになっている場合、新しくMy推しに追加できなくなります。

isGroupは、タレントが個人ではなくグループの場合にtrueになります。これがtrueの場合My推しに追加できません。

### TalentGroup

タレントが所属するグループです。

### User

notificationGerira: ゲリラ配信の通知を受け取るかどうか
notificationGeriraMode: どの範囲でゲリラ配信の通知をうけとるか ("all" or "myoshi")
notificationMyoshiStartProgram: My推しの配信が開始された際の通知を受け取るかどうか
notificationMyoshiCreateProgram: My推しの配信予定が作成された際の通知を受け取るかどうか

favoriteTalents: My推しに登録したタレント。FavoriteTalentsOnUsersのorder順に並んでいる。

### WebPushSubscription

ウェブプッシュ通知に必要なデータ

### WebPushTopic

ウェブプッシュの種類を表すもの。ウェブプッシュ通知を受け取るためには、このトピックをユーザーが購読する必要がある。

topic: この値はユニークであり、以下のようになる

- Programの場合: program-{platform}\_{programId}
- Talentの場合: talent-{talentId}

program: DB設定のミスで複数存在する事になっているが、Programの場合は一つだけ存在する。
talent: DB設定のミスで複数存在することになっているが、Talnetの場合は一つだけ存在する。

## ファイル構成

### src/domain

ドメイン定義とドメインサービスとそれに関連するオブジェクトなどが格納されるディレクトリです。
src/domain外のファイルや、ライブラリ(importが必要なNode.js標準ライブラリを含む)に依存してはいけません。

#### src/domain/entities

エンティティの定義と実装が格納されるディレクトリです。
ここにはドメインの定義とドメインサービスが記述されます。
例えば以下のようになります。

```
base.ts - abstract class Entity
talent.ts - class Talent
program.ts - class Program
```

ここで、base.tsには以下のような機能を持たせてください。
Entity<"unsave"> と Entity<"saved">を作り、"saved"の方には"id","createdAt","updatedAt"フィールドを追加してください。
また、以下のメソッドをabstractで定義してください。

- save: id, createdAt, updatedAtを引数に取る。戻り値はEntity<"saved">
- update: Partialのオブジェクトを引数に取る。戻り値はEntity<"unsaved" or "save">
- copy: 戻り値はEntity<"unsaved" or "save">

原則すべてのエンティティはこのbase.tsのEntityを継承してください。

#### src/domain/dto

DTOはこのディレクトリ配下に実装してください。
例えば以下のようになります。

```
talent.ts - type CreateUnsavedTalentDTO, type CreateSavedTalentDTO, type CreateTalentDTO<T extends EntityType = EntityType>, type UpdateTalentDTO
program.ts - type CreateUnsavedProgramDTO, type CreateSavedProgramDTO type CreateProgramDTO<T extends EntityType = EntityType>, type UpdateProgramDTO
```

#### src/domain/enum

Enumはこのディレクトリ配下に実装してください。
例えば以下のようになります。

```
programStatus.ts
```

#### src/domain/valueObjects

ValueObjectはこのディレクトリ配下に実装してください。
例えば以下のようになります。

```
youTubeDescription.ts - 説明欄からユーザーID(@xxxx)を抽出する機能を実装します

```

#### src/domain/errors

Errorを継承したカスタムエラーを実装します。
すべてのエラーはErrorを継承したCoreErrorを継承してください。
例えば以下のようになります。

```
base.ts - class CoreError extends Error
notfound.ts - class NotFoundError extends CoreError
```

### src/app

アプリケーションサービスの実装やそれに関連するインターフェイスをこの中で定義します。

#### src/app/services

アプリケーションサービスの実装をここに配置します。関数名は必ず~Serviceにしてください。
サービスは関数で実装し、データはdtoでまとめて受け取ってください。また、リポジトリやプロバイダーも引数で受け取ってください。
例えば以下のようになります。

```
talents/create.ts - interface CreateTalentServiceDTO,  function CreateTalentService(data: CreateTalentServiceDTO, repo: ITalentRepository, ...),
```

#### src/app/repositories

リポジトリーのインターフェースをここに定義します。
例えば以下のようになります。

```
talent.ts - interface ITalentRepository
```

#### src/app/providers

リポジトリー（データの永続化）以外でサードパーティー依存の処理が必要な場合は、ここに定義します。
例えば以下のようになります。

```
youTubeDataAPI.ts - interface YouTubeDataAPI
```

#### src/app/utils

アプリケーションサービス層で共通の処理かつ特定のエンティティに依存しない場合はここに実装します。

### src/infra

サードパーティのライブラリなどに依存する処理の実装をここに配置します。
例えば以下のようなフォルダ構成になります。

```
/db/prisma/repositories - リポジトリは以下のようにライブラリーの名前でディレクトリを切って、その下に配置してください。
/db/prisma/providers - 複数プロバイダーがある場合はprovidersの下に配置してください。
/db/youtube/provider.ts - プロバイダーが一つの場合は、単体のファイルにしてしまっても構いません。
```

#### src/infra/factory

アプリケーションサービスを、リポジトリやプリバイダ―を引数に渡さなくても使用できるようにするファクトリー関数を実装します。
関数名は。アプリケーションサービスから~Serviceを削除したものにしてください。
例えば以下のようになります。

```
talent.ts - function CreateTalent(data: CreateTalentServiceDTO)
```

## CorePackageが担う範囲について

### PostregSQLの読み書き

これはCoreパッケージですべて行えるようにする。最終的にapps配下のすべてのアプリはdb(prisma)を触らないようにする。

### アプリケーションロジック

すべてのアプリケーションロジックは必ずCoreパッケージに実装するようにする。

### Queueの発行

BullMQを搭載し、Queueの発行を行う

### Workerの実装

Queueのデータを受け取ってアプリケーションサービスを呼び出すようにする

### 通知の送信処理

現在apps/workerにあるが、CorePackageに移譲する。

## CorePackageが担わない範囲について

### Workerの実行

Workerを実際に実行するのはappsにあるworkerであるため

## リポジトリ走査結果と提案

- スキーマファイル: [packages/db/prisma/schema.prisma](packages/db/prisma/schema.prisma#L1) に以下のモデルが定義されています: `Program`, `YouTubeChannel`, `Talent`, `TalentGroup`, `User`, `WebPushSubscription`, `WebPushTopic`, `FavoriteTalentsOnUsers`。
- Prisma のジェネレータ設定: Prisma client は `packages/db/src/generated/client` に出力され、Zod 用の型は `packages/db/src/zod` に生成されます。
- 既存コード依存: アプリ側で `@holoyotei/db` の型（例: `Program`, `Talent`）が参照されています（例: [apps/web/app/hooks/useHoloTV.tsx](apps/web/app/hooks/useHoloTV.tsx#L1)）。Core導入時は型の移行や互換レイヤの用意が必要です。

提案する移行手順:

1. `src/domain` にエンティティ／DTO／Enum／ValueObject をスキーマに合わせて実装する（まずは `Program`, `Talent` から着手推奨）。
2. `src/app/repositories` にリポジトリのインターフェイスを定義する（`ITalentRepository` 等）。
3. `src/infra/db/prisma/repositories` に Prisma client (`@holoyotei/db` の生成クライアント) を利用した具体実装を置く。
4. `src/app/providers` に外部API依存のインターフェイス（YouTubeDataAPI 等）を定義し、`src/infra/providers` に実装を置く。
5. `src/infra/factory` でアプリケーションサービスを引数なしで利用できるファクトリを作成する（既存サービス名から `~Service` を除いた関数名）。
6. Zod/Prisma で生成済みのスキーマを利用して入力検証や変換を行う。必要なら `src/app/utils` に変換ユーティリティを追加。
7. 単体テストと型互換チェックで安全性を検証しつつ開発を進める。

開発上の注意点:

- `src/domain` は外部ライブラリ（Prisma など）に依存させないこと。永続化依存は `src/infra` に限定する。
- 既存の `@holoyotei/db` を直接参照している箇所は多いため、移行は段階的に行い、アプリ側でのリファクタ作業も計画に入れる。

次のアクション: どのエンティティから着手するか指示をください（例: `Program` → `Talent` の順で実装します）。

## 依存関係について

当面の移行方針として、`core` パッケージは既存のデータアクセス層と型定義を持つ `@holoyotei/db` に依存します。具体的なルールは以下の通りです。

- `src/domain` は引き続き外部ライブラリに依存しない純粋なドメイン定義を保持する。
- 永続化や Prisma クライアントを使用する実装は `src/infra`（例: `src/infra/db/prisma`）に置き、そこで `@holoyotei/db` の生成クライアントや型を参照する。
  （注）本ドキュメントは Core パッケージの作成にフォーカスします。apps 側の移行手順やスケジュールはこのファイルからは外しています。

この方針により、移行中も既存アプリのビルドや型チェックが破綻しないことを重視します。必要であれば、`packages/core/package.json` に `@holoyotei/db` を `peerDependencies`/`dependencies` として明記します。
