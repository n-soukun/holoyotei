// worker の内部APIが返すデータの型（worker の services が返す Prisma の型から導かれる）。
// 型だけを再エクスポートするので、クライアント側のコードから import してもよい。
export type {
    ProgramWithTalentResponse as ProgramWithTalent,
    ProgramForPlayerResponse as ProgramForPlayer,
    TalentSummaryResponse as TalentSummary,
    TalentCardResponse as TalentCard,
    SidebarTalentResponse as SidebarTalent,
    UserResponse as User,
} from "@holoyotei/worker/internal-api";
