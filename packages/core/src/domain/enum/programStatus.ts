export enum ProgramStatus {
  Scheduled = 0,
  Live = 1,
  Ended = 2,
}

export const programStatusFromNumber = (n: number): ProgramStatus => {
  switch (n) {
    case 0:
      return ProgramStatus.Scheduled;
    case 1:
      return ProgramStatus.Live;
    case 2:
      return ProgramStatus.Ended;
    default:
      throw new Error(`Invalid program status: ${n}`);
  }
};
