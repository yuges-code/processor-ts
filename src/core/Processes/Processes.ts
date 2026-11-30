import Process from "./Process";
import type { OptionsData } from "../Options/Options";

export type ProcessData = {
    name: string,
    relations?: string[],
    options?: OptionsData,
    action: (data: any) => boolean,
};

export default class Processes
{
    protected items: Map<string, Process>;

    public constructor()
    {
        this.items = new Map();
    };

    public set(process: Process): this
    {
        this.items.set(process.name, process);

        return this;
    };

    public get(name: string): Process | undefined
    {
        return this.items.get(name);
    };

    public has(name: string): boolean
    {
        return this.items.has(name);
    };

    public delete(name: string): this
    {
        this.items.delete(name);

        return this;
    };

    public clear(): this
    {
        this.items.clear();

        return this;
    }

    public all(): Process[]
    {
        return [...this.items.values()];
    };

    public each(callbackfn: (value: Process, index: number, array: Process[]) => void | false): void
    {
        const values = this.all();;

        for (let index = 0; index < values.length; index++) {
            const result = callbackfn(values[index], index, values);
            
            if (result === false) {
                break;
            }
        }
    };

    public parse(processes: ProcessData[]): this
    {
        this.clear();

        processes.forEach(process => {
            this.set(
                new Process(process.name, process.action)
                    .setRelations(process.relations)
                    .setOptionsData(process.options)
            );
        });

        return this;
    };

    public findRelations(process: Process): Processes
    {
        const processes = new Processes();

        this.items.forEach(item => {
            if (process.relations?.includes(item.name)) {
                processes.set(item);
            }
        });

        return processes;
    };

    public length(): number
    {
        return this.items.size;
    };
};
