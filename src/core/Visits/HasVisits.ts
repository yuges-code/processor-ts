import Visits from "./Visits";
import Process from "../Processes/Process";

type Constructor<T = object> = new (...args: any[]) => T;

export default function HasVisits<T extends Constructor>(base: T)
{
    return class extends base
    {
        protected visits: Visits;

        constructor(...args: any) {
            super(...args);

            this.visits = new Visits();
        };

        public addVisit(process: Process): this
        {
            this.visits.add(process.name);

            return this;
        };

        public hasVisit(process: Process): boolean
        {
            return this.visits.has(process.name);
        };

        public deleteVisit(process: Process): this
        {
            this.visits.delete(process.name);

            return this;
        };

        public clearVisits(): this
        {
            this.visits.clear();

            return this;
        };
    };
};
