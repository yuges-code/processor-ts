import type GConstructor from "../../types/GConstructor";
import Processes, { type ProcessData } from "./Processes";
import type HasProcessesInterface from "../../interfaces/HasProcessesInterface";

export default function HasProcesses<TBase extends GConstructor>(base: TBase):
    TBase & GConstructor<HasProcessesInterface>
{
    return class HasProcesses
        extends base
        implements HasProcessesInterface
    {
        public processes: Processes;

        constructor(...args: any[])
        {
            super(...args);

            this.processes = new Processes();
        };

        public getProcesses(): Processes
        {
            return this.processes;
        };

        public setProcessesData(processes: ProcessData[]): this
        {
            this.processes.parse(processes);

            return this;
        };
    };
};
