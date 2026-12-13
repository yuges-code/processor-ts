import Process from "./Processes/Process";
import HasVisits from "./Visits/HasVisits";
import type Results from "./Results/Results";
import HasOptions from "./Options/HasOptions";
import HasResults from "./Results/HasResults";
import Processes from "./Processes/Processes";
import HasProcesses from "./Processes/HasProcesses";
import Options, { type Operator, type OptionsData } from "./Options/Options";

const Base = HasProcesses(HasResults(HasVisits(HasOptions(class {}))));

type VerboseResult = {
    result: boolean | undefined;
    results: Results;
};

export default class Processor extends Base
{
    protected data: unknown;

    public constructor(data: unknown)
    {
        super();

        this.data = data;
    };

    public process(options: Partial<OptionsData> & { verbose: true }): VerboseResult;
    public process(options?: Partial<OptionsData> & { verbose?: false }): boolean | undefined;

    public process(options: Partial<OptionsData> = {}): VerboseResult | boolean | undefined
    {
        const result = this
            .clearVisits()
            .clearResults()
            .setOptionsData(options)
            .runProcesses(this.processes.roots(), this.options);

        return this.options.verbose
            ? {
                result: result,
                results: this.results,
            }
            : result;
    };

    protected runProcesses(processes: Processes, options: Options): boolean | undefined
    {
        let result: boolean | undefined;

        for (const process of processes.all()) {
            const executed = this.runProcess(process, options);

            result = result === undefined
                ? executed
                : this.mergeResult(result, executed, options.operator);

            if (this.shouldShortCircuit(result, options)) {
                break;
            }
        }

        return result;
    };

    protected runProcess(process: Process, options: Options): boolean
    {
        const found = this.getResult(process, options);

        if (found !== undefined) {
            return found;
        }

        if (this.hasVisit(process)) {
            throw new Error(`Cyclic dependency in the rules: ${process.name}.`);
        }

        this.addVisit(process);

        let result: boolean;
        const processOptions = process.getOptions();

        try {
            result = process.action(this.data);

            if (typeof result !== 'boolean') {
                throw new TypeError('The return type of action must be boolean.');
            }

            if (! this.shouldShortCircuit(result, processOptions)) {
                const executed = this.runRelations(process);

                result = this.mergeResult(result, executed, processOptions.operator);
            }

            this.setResult(process, options, result);
        } finally {
            this.deleteVisit(process);
        }

        return result;
    };

    protected runRelations(process: Process): boolean | undefined
    {
        if (! process.hasRelations()) {
            return undefined;
        }

        const processes = this.processes.findRelations(process.getRelations());

        if (! processes.length()) {
            return undefined;
        }

        return this.runProcesses(processes, process.getOptions());
    };

    protected mergeResult(oldValue: boolean, newValue?: boolean, operator?: Operator): boolean
    {
        if (newValue === undefined || operator === undefined) {
            return oldValue;
        }

        return operator === 'and'
            ? oldValue && newValue
            : oldValue || newValue;
    };

    public setData(data: unknown): this
    {
        this.data = data;

        this.results.invalidate();

        return this;
    };

    public shouldShortCircuit(result: boolean, options: Options): boolean
    {
        if (! options.exhaustive) {
            if (
                (options.operator === 'or' && result === true) ||
                (options.operator === 'and' && result === false)
            ) {
                return true;
            }
        }

        return false;
    };
};
