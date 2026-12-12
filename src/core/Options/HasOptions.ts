import Options, { type OptionsData } from "./Options";
import type GConstructor from "../../types/GConstructor";
import type HasOptionsInterface from "../../interfaces/HasOptionsInterface";

export default function HasOptions<TBase extends GConstructor>(base: TBase):
    TBase & GConstructor<HasOptionsInterface>
{
    return class HasOptions
        extends base
        implements HasOptionsInterface
    {
        public options: Options;

        constructor(...args: any[])
        {
            super(...args);

            this.options = new Options();
        };

        public getOptions(): Options
        {
            return this.options;
        };

        public setOptionsData(options?: Partial<OptionsData>): this
        {
            if (options) {
                this.options.set(options);
            }

            return this;
        };
    };
};
