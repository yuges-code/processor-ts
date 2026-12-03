import Processes, { type ProcessData } from "./Processes";

type Constructor<T = object> = new (...args: any[]) => T;

export default function HasProcesses<T extends Constructor>(base: T)
{
    return class extends base
    {
        protected processes: Processes;

        constructor(...args: any)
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
