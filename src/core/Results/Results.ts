import Options from "../Options/Options";
import Process from "../Processes/Process";

export default class Results
{
    protected items: Map<string, boolean>;

    public constructor()
    {
        this.items = new Map();
    };

    public set(process: Process, options: Options, value: boolean): this
    {
        this.items.set(this.key(process, options), value);

        return this;
    };

    public get(process: Process, options: Options): boolean | undefined
    {
        return this.items.get(this.key(process, options));
    };

    public clear(): this
    {
        this.items.clear();

        return this;
    };

    public key(process: Process, options: Options): string
    {
        const normalized = {
            relations: process.relations === undefined
                ? undefined
                : [...process.relations].sort(),
        };

        const data = {
            ...normalized,
            ...options.get(),
        };

        return `${process.name}::${JSON.stringify(data)}`
    }
};
