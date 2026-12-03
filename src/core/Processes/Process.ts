import HasOptions from "../Options/HasOptions";

export default class Process extends HasOptions(class {})
{
    public name: string;
    protected relations: Set<string>;
    public action: (data: unknown) => boolean;

    public constructor(
        name: string,
        action: (data: unknown) => boolean
    ) {
        super();

        this.name = name;
        this.action = action;
        this.relations = new Set();
    };

    public getRelations(): string[]
    {
        return [...this.relations.values()];
    };

    public setRelations(relations?: string[]): this
    {
        if (! Array.isArray(relations)) {
            return this;
        }

        this.relations.clear();

        for (const relation of relations) {
            this.relations.add(relation);
        }

        return this;
    };

    public hasRelations(): boolean
    {
        return this.relations.size > 0;
    };
};
