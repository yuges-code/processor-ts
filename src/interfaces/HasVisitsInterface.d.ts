import type Visits from "../core/Visits/Visits";
import type Process from "../core/Processes/Process";

export default interface HasVisitsInterface
{
    visits: Visits;
    addVisit(process: Process): this;
    hasVisit(process: Process): boolean;
    deleteVisit(process: Process): this;
    clearVisits(): this;
};
