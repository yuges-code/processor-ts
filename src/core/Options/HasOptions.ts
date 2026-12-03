import Options, { type OptionsData } from "./Options";

type Constructor<T = object> = new (...args: any[]) => T;

export default function HasOptions<T extends Constructor>(base: T)
{
    return class extends base
    {
        protected options: Options;

        constructor(...args: any)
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
