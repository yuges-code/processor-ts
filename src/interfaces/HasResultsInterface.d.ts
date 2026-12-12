import type Results from "../core/Results/Results";
import type Options from "../core/Options/Options";
import type Process from "../core/Processes/Process";

export default interface HasResultsInterface
{
        results: Results;
        getResult(process: Process, options: Options): boolean | undefined;
        setResult(process: Process, options: Options, result: boolean): this;
        getResults(): Readonly<Results>;
        clearResults(): this;
};
