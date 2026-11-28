
type OptionsKeys = {
    [K in keyof Options]: Options[K] extends Function ? never : K;
}[keyof Options];

const operators = ['and', 'or'] as const;

export type Operator = typeof operators[number];
export type OptionsData = Pick<Options, OptionsKeys>;

export default class Options
{
    public verbose: boolean = false;
    public operator: Operator = 'and';
    public exhaustive: boolean = false;

    public set(options: Partial<OptionsData>): this
    {
        this
            .setVerbose(options.verbose)
            .setOperator(options.operator)
            .setExhaustive(options.exhaustive);

        return this;
    };

    public setVerbose(verbose?: boolean): this
    {
        if (typeof verbose === 'boolean') {
            this.verbose = verbose;
        }

        return this;
    };

    public setOperator(operator?: Operator): this
    {
        if (this.isOperator(operator)) {
            this.operator = operator;
        }

        return this;
    };

    public setExhaustive(exhaustive?: boolean): this
    {
        if (typeof exhaustive === 'boolean') {
            this.exhaustive = exhaustive;
        }

        return this;
    };

    public isOperator(operator: unknown): operator is Operator 
    {
        return (operators as readonly unknown[]).includes(operator);
    };

    public get(): OptionsData
    {
        return {
            verbose: this.verbose,
            operator: this.operator,
            exhaustive: this.exhaustive,
        };
    };
};
