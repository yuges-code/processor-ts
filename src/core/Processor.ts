import Process from "./Processes/Process";
import HasVisits from "./Visits/HasVisits";
import HasOptions from "./Options/HasOptions";
import HasResults from "./Results/HasResults";
import Processes from "./Processes/Processes";
import HasProcesses from "./Processes/HasProcesses";
import Options, { type Operator, type OptionsData } from "./Options/Options";

const Base = HasProcesses(HasResults(HasVisits(HasOptions(class {}))));

export default class Processor extends Base
{
    public data!: unknown;

    public constructor()
    {
        super();
    };

    public process(options: Partial<OptionsData> = {})
    {
        const result = this
            .clearVisits()
            .clearResults()
            .setOptionsData(options)
            .runProcesses(this.processes, this.options);

        return this.options.verbose
            ? {
                result: result,
                details: this.results,
            }
            : result;
    };

    public runProcesses(processes: Processes, options: Options): boolean | undefined
    {
        let result: boolean | undefined;

        processes.each(process => {
            const executed = this.runProcess(process, options);

            result = result === undefined
                ? executed
                : this.mergeResult(result, executed, options.operator);

            if (! options.exhaustive) {
                if (
                    (options.operator === 'or' && result === true) ||
                    (options.operator === 'and' && result === false)
                ) {
                    return false;
                }
            }
        });

        return result;
    };

    public runProcess(process: Process, options: Options): boolean
    {
        const found = this.getResult(process, options);

        if (found !== undefined) {
            return found;
        }

        if (this.hasVisit(process)) {
            throw new Error(`Cyclic dependency in the rules: ${process.name}`);
        }

        this.addVisit(process);

        let result: boolean;

        try {
            result = process.action(this.data);

            if (
                ! options.exhaustive &&
                (
                    (options.operator === 'or' && result === false) ||
                    (options.operator === 'and' && result === true)
                )
            ) {
                const executed = this.runRelations(process);

                result = this.mergeResult(result, executed, options.operator);
            }

            this.setResult(process, options, result);
        } finally {
            this.deleteVisit(process);
        }

        return result;
    };

    public runRelations(process: Process): boolean | undefined
    {
        if (!process.relations || !process.relations.length) {
            return undefined;
        }

        const processes = this.processes.findRelations(process);

        if (! processes.length()) {
            return undefined;
        }

        return this.runProcesses(processes, process.options);
    };

    public mergeResult(oldValue: boolean, newValue?: boolean, operator?: Operator): boolean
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

        return this;
    };
};
