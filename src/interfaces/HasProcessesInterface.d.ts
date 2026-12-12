import type Processes from "../core/Processes/Processes";
import type { ProcessData } from "../core/Processes/Processes";

export default interface HasProcessesInterface
{
    processes: Processes;
    getProcesses(): Processes;
    setProcessesData(processes: ProcessData[]): this;
};
