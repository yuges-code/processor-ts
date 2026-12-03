
type OptionsKeys = {
    [K in keyof Options]: Options[K] extends Function ? never : K;
}[keyof Options];

const operators = ['and', 'or'] as const;

export type Operator = typeof operators[number];
export type OptionsData = Pick<Options, OptionsKeys>;

export default class Options
{
    protected static readonly preset = {
        verbose: false,
        operator: 'and',
        exhaustive: false,
    } satisfies OptionsData;

    public verbose: boolean;
    public operator: Operator;
    public exhaustive: boolean;

    public constructor()
    {
        this.verbose = Options.preset.verbose;
        this.operator = Options.preset.operator;
        this.exhaustive = Options.preset.exhaustive;
    };

    public set(options: Partial<OptionsData>): this
    {
        this
            .reset()
            .setVerbose(options.verbose)
            .setOperator(options.operator)
            .setExhaustive(options.exhaustive);

        return this;
    };

    public reset(): this
    {
        this
            .setVerbose(Options.preset.verbose)
            .setOperator(Options.preset.operator)
            .setExhaustive(Options.preset.exhaustive);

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
