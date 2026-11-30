import HasOptions from "../Options/HasOptions";

export default class Process extends HasOptions(class {})
{
    public name: string;
    public relations?: string[];
    public action: (data: unknown) => boolean;

    public constructor(
        name: string,
        action: (data: unknown) => boolean
    ) {
        super();

        this.name = name;
        this.action = action;
    };

    public setRelations(relations?: string[]): this
    {
        if (Array.isArray(relations)) {
            this.relations = relations
        }

        return this;
    };

    public hasRelations(): boolean
    {
        return Array.isArray(this.relations) &&
            this.relations.length > 0;
    };
};
