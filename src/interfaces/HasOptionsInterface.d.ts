import type Options from "../core/Options/Options";
import type { OptionsData } from "../core/Options/Options";

export default interface HasOptionsInterface
{
    options: Options;
    getOptions(): Options;
    setOptionsData(options?: Partial<OptionsData>): this;
};
