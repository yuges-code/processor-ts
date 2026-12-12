import Visits from "./Visits";
import Process from "../Processes/Process";
import type GConstructor from "../../types/GConstructor";
import type HasVisitsInterface from "../../interfaces/HasVisitsInterface";

export default function HasVisits<TBase extends GConstructor>(base: TBase):
    TBase & GConstructor<HasVisitsInterface>
{
    return class HasVisits
        extends base
        implements HasVisitsInterface
    {
        public visits: Visits;

        constructor(...args: any[]) {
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
