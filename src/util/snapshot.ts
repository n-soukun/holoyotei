import v8 from "node:v8";
import fs from "node:fs";
import path from "node:path";

import { log } from "@/log";

let timerId: NodeJS.Timeout | null = null;

// Creates a heap snapshot file with an auto-generated name
export function takeSnapshot() {
    const memoryUsage = process.memoryUsage();
    log.info(`Memory usage:`, memoryUsage);
    const snapshotDir = "./tmp/snapshots";
    fs.mkdirSync(snapshotDir, { recursive: true });
    const outputPath = path.join(snapshotDir, `snapshot-${Date.now()}.heapsnapshot`);
    const snapshotPath = v8.writeHeapSnapshot(outputPath);
    log.info(`Heap snapshot written to: ${snapshotPath}`);

    // スナップショットが10件以上ある場合、古いものから削除
    const files = fs.readdirSync(snapshotDir);
    if (files.length > 10) {
        const sortedFiles = files.sort((a, b) => parseInt(a) - parseInt(b));
        const deletePath = path.join(snapshotDir, sortedFiles[0]);
        fs.unlinkSync(deletePath);
        log.info(`Deleted old snapshot: ${deletePath}`);
    }
}

export function startSnapshotTimer() {
    if (timerId) {
        clearInterval(timerId);
    }
    timerId = setInterval(takeSnapshot, 60000);
}

export function stopSnapshotTimer() {
    if (timerId) {
        clearInterval(timerId);
    }
}
