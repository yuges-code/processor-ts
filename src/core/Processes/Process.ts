import HasOptions from "../Options/HasOptions";

export default class Process extends HasOptions(class {})
{
    public name: string;
    public relations?: string[];
    public action: (data: any) => boolean;

    public constructor(
        name: string,
        action: (data: any) => boolean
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
