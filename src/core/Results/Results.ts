import Options from "../Options/Options";
import Process from "../Processes/Process";

export default class Results
{
    protected version: number;

    protected items: Map<string, boolean>;

    public constructor()
    {
        this.version = 0;
        this.items = new Map();
    };

    public invalidate(): this
    {
        this.version++;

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
        const data = options.get();
        const relations = process.getRelations();

        const normalized = {
            data: {
                version: this.version,
            },
            relations: relations.sort(),
            options: {
                operator: data.operator,
                exhaustive: data.exhaustive,
            },
        };


        return `${process.name}::${JSON.stringify(normalized)}`
    }
};
