export interface ISendNoticeProvider {
    sendStartProgramNotice(programId: number): Promise<void>;
    sendStartGuerrillaProgramNotice(programId: number): Promise<void>;
    sendCreateProgramNotice(programId: number): Promise<void>;
}
