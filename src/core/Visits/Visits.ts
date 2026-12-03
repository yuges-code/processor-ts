export default class Visits
{
    protected items: Set<string>;

    public constructor()
    {
        this.items = new Set();
    };

    public add(value: string): this
    {
        this.items.add(value);

        return this;
    };

    public delete(value: string): this
    {
        this.items.delete(value);

        return this;
    };

    public has(value: string): boolean
    {
        return this.items.has(value);
    };

    public clear(): this
    {
        this.items.clear();

        return this;
    };
};
