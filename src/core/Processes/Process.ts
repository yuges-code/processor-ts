import HasOptions from "../Options/HasOptions";

export default class Process extends HasOptions(class {})
{
    public name: string;
    protected lazy: boolean;
    protected relations: Set<string>;
    protected sortedRelations: string[];
    public action: (data: unknown) => boolean;

    public constructor(
        name: string,
        action: (data: unknown) => boolean,
        lazy: boolean = false
    ) {
        super();

        this.name = name;
        this.lazy = lazy;
        this.action = action;
        this.relations = new Set();
        this.sortedRelations = [];
    };

    public getLazy(): boolean
    {
        return this.lazy;
    };

    public setLazy(lazy?: boolean): this
    {
        if (typeof lazy === 'boolean') {
            this.lazy = lazy;
        }

        return this;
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
