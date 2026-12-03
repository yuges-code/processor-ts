import HasOptions from "../Options/HasOptions";

export default class Process extends HasOptions(class {})
{
    public name: string;
    protected relations: Set<string>;
    protected sortedRelations: string[];
    public action: (data: unknown) => boolean;

    public constructor(
        name: string,
        action: (data: unknown) => boolean
    ) {
        super();

        this.name = name;
        this.action = action;
        this.relations = new Set();
        this.sortedRelations = [];
    };

    public getRelations(): readonly string[]
    {
        return this.sortedRelations;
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

        this.sortedRelations = [...this.relations].sort();

        return this;
    };

    public hasRelations(): boolean
    {
        return this.relations.size > 0;
    };
};
