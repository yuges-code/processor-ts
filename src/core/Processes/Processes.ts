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
    protected items: Process[];

    public constructor()
    {
        this.items = [];
    };

    public length(): number
    {
        return this.items.length;
    };

    public add(process: Process): this
    {
        const index = this.findIndex(process);

        if (index !== -1) {
            this.items.splice(index, 1);
        }

        this.items.push(process);

        return this;
    };

    public each(callbackfn: (value: Process, index: number, array: Process[]) => void | false): void
    {
        for (let index = 0; index < this.items.length; index++) {
            const result = callbackfn(this.items[index], index, this.items);
            
            if (result === false) {
                break;
            }
        }
    };

    public parse(processes: ProcessData[]): this
    {
        processes.forEach(process => {
            this.add(
                new Process(process.name, process.action)
                    .setRelations(process.relations)
                    .setOptionsData(process.options)
            );
        });

        return this;
    };

    public find(process: Process): Process | undefined
    {
        return this.items.find(
            item => item.name === process.name
        );
    };

    public findIndex(process: Process): number
    {
        return this.items.findIndex(
            item => item.name === process.name
        );
    };

    public findRelations(process: Process): Processes
    {
        const processes = new Processes();

        this.items.forEach(item => {
            if (process.relations?.includes(item.name)) {
                processes.add(item);
            }
        });

        return processes;
    };
};
