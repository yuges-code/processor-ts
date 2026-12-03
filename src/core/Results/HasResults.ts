import Results from "./Results";
import Options from "../Options/Options";
import Process from "../Processes/Process";

type Constructor<T = object> = new (...args: any[]) => T;

export default function HasResults<T extends Constructor>(base: T)
{
    return class extends base
    {
        protected results: Results;

        constructor(...args: any) {
            super(...args);

            this.results = new Results();
        };

        public setResult(process: Process, options: Options, result: boolean): this
        {
            this.results.set(process, options, result);

            return this;
        };

        public getResult(process: Process, options: Options): boolean | undefined
        {
            return this.results.get(process, options);
        };

        public getResults(): Readonly<Results>
        {
            return this.results;
        };

        public clearResults(): this
        {
            this.results.clear();

            return this;
        };
    };
};
