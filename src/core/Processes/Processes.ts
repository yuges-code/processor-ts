import Process from "./Process";
import type { OptionsData } from "../Options/Options";

export type ProcessAction<TData = unknown> = (data: TData) => boolean;

export type ProcessData<TData = unknown> = {
    name: string,
    lazy?: boolean,
    relations?: string[],
    options?: OptionsData,
    action: ProcessAction<TData>;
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
    };

    public all(): Process[]
    {
        return [...this.items.values()];
    };

    public roots(): Processes
    {
        const processes = new Processes();

        for (const process of this.items.values()) {
            if (process.getLazy()) {
                continue;
            }

            processes.set(process);
        }

        return processes;
    };

    public parse(processes: ProcessData[]): this
    {
        this.clear();

        processes.forEach(process => {
            this.set(
                new Process(process.name, process.action)
                    .setLazy(process.lazy)
                    .setRelations(process.relations)
                    .setOptionsData(process.options)
            );
        });

        return this;
    };

    public findRelations(relations: readonly string[]): Processes
    {
        const processes = new Processes();

        relations.forEach(relation => {
            const process = this.get(relation);

            if (! process) {
                throw new Error(`Unknown relation: "${relation}".`);
            }

            processes.set(process);
        });

        return processes;
    };

    public length(): number
    {
        return this.items.size;
    };
};
