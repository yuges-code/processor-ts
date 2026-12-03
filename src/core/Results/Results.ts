import Options from "../Options/Options";
import Process from "../Processes/Process";

export default class Results
{
    protected dataVersion: number;

    protected items: Map<string, boolean>;

    public constructor()
    {
        this.dataVersion = 0;
        this.items = new Map();
    };

    public invalidate(): this
    {
        this.dataVersion++;

        this.items.clear();

        return this;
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
        const relations = process.getRelations().join(',');

        return `${this.dataVersion}|${process.name}|${options.operator}|${options.exhaustive ? 1 : 0}|${relations}`;
    };
};
